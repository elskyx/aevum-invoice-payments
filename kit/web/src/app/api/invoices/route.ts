import { NextResponse } from "next/server";
import { isAddress, isHex, parseUnits, type Address, type Hex } from "viem";
import { TUSD8_DECIMALS } from "@aevum-kit/aevum";
import { invoiceOrderId, normalizeInvoiceNumber } from "@/lib/invoice";
import { lookupInvoice, registerInvoice } from "@/lib/invoice-store";

/**
 * Invoice registry API.
 *
 * POST /api/invoices  { chainId, orderId, number, description?, amount, merchant }
 *   Registers the price of an invoice so the gasless relayer can validate it.
 *   The order id must derive from (merchant, number) — the same derivation the
 *   merchant's page uses — so nobody can attach a price to an unrelated order.
 *
 * GET /api/invoices?chainId=44005&orderId=0x…
 *   Returns the registered invoice, so a payer who lands on /pay/<orderId>
 *   without the link's query details can still see what the invoice is for.
 */

const MAX_AMOUNT = 1_000_000; // tUSD8 per invoice; a sanity cap, not a business rule.

function fail(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

/** A positive decimal string that fits tUSD8's 6 decimals and the sanity cap. */
function validAmount(raw: unknown): raw is string {
  if (typeof raw !== "string" || !/^\d+(\.\d{1,6})?$/.test(raw)) return false;
  try {
    const units = parseUnits(raw, TUSD8_DECIMALS);
    return units > 0n && units <= parseUnits(String(MAX_AMOUNT), TUSD8_DECIMALS);
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return fail("Request body must be JSON.");
  }
  const { chainId, orderId, number, amount, merchant } = body;
  if (typeof chainId !== "number" || !Number.isInteger(chainId) || chainId <= 0) return fail("Bad chainId.");
  if (typeof orderId !== "string" || !isHex(orderId) || orderId.length !== 66) return fail("Bad orderId.");
  if (typeof number !== "string" || normalizeInvoiceNumber(number).length === 0) return fail("Bad invoice number.");
  if (typeof merchant !== "string" || !isAddress(merchant)) return fail("Bad merchant address.");
  if (!validAmount(amount)) return fail("Bad amount.");

  // The binding that makes the registry trustworthy: the price is attached to
  // an order id that provably belongs to this merchant + invoice number.
  if (invoiceOrderId(merchant as Address, number) !== (orderId as Hex)) {
    return fail("The order id doesn't match this merchant and invoice number.");
  }

  registerInvoice(chainId, orderId as Hex, {
    amount,
    merchant,
    number: normalizeInvoiceNumber(number),
    registeredAt: Date.now(),
  });
  return NextResponse.json({ ok: true });
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const chainId = Number(url.searchParams.get("chainId"));
  const orderId = url.searchParams.get("orderId") ?? "";
  if (!Number.isInteger(chainId) || chainId <= 0 || !isHex(orderId) || orderId.length !== 66) {
    return fail("Bad chainId or orderId.");
  }
  const invoice = lookupInvoice(chainId, orderId);
  if (!invoice) return fail("Invoice not registered on this server.", 404);
  return NextResponse.json({ amount: invoice.amount, merchant: invoice.merchant, number: invoice.number });
}
