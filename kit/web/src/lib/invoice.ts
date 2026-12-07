import { keccak256, toHex, type Address, type Hex } from "viem";
import { basePath, staticExport } from "./env";

/**
 * Invoice Payments on top of the kit's Checkout contract.
 *
 * An invoice is just an order id with a human face:
 *   orderId = keccak256("aevum-invoice:v1:<merchant address>:<INVOICE NUMBER>")
 *
 * The derivation is deterministic and public, which buys two things:
 *  - a payment link is self-verifying: anyone can recompute the order id from the
 *    merchant address + invoice number in the link and check they match, so a
 *    tampered link (wrong amount is harder, see below) can't silently point at
 *    a different order;
 *  - the merchant needs no database to find an invoice again — number + their
 *    own address is enough.
 *
 * What the derivation does NOT protect: the amount travels in the link, and the
 * contract accepts any amount for an order id. So the amount is always checked
 * against the merchant's own record (and, for gasless payments, against the
 * server-side registry in invoice-store.ts) before an invoice counts as paid.
 * `paymentOf(orderId)` on chain is the source of truth for "was something paid,
 * by whom, and how much" — never trust the link alone.
 */
export interface Invoice {
  /** Human invoice number, normalized (upper case, no spaces), e.g. "INV-0001". */
  number: string;
  /** What the invoice is for. Shown to the payer; never sent on chain. */
  description: string;
  /** Amount due as a decimal string in whole tokens, e.g. "25.50" (tUSD8 has 6 decimals). */
  amount: string;
  /** The merchant wallet. Checkout pays this address (it is Checkout's merchant). */
  merchant: Address;
  /** Creation time, ms since epoch. Display only. */
  createdAt: number;
}

export function normalizeInvoiceNumber(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, "-");
}

/** The Checkout order id for an invoice. See the note at the top of this file. */
export function invoiceOrderId(merchant: Address, number: string): Hex {
  return keccak256(toHex(`aevum-invoice:v1:${merchant.toLowerCase()}:${normalizeInvoiceNumber(number)}`));
}

export const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000";

export interface OnChainPayment {
  payer: string;
  paidAt: bigint;
  amount: bigint;
}

export type InvoiceStatus = "unpaid" | "paid" | "underpaid";

/**
 * An order id counts as paid only when a payment exists AND it covers the full
 * invoice amount. Checkout accepts any amount, so a dust payment must not settle
 * an invoice (the kit's README warns about exactly this). An underpaid invoice
 * can NOT be topped up: Checkout refuses a second payment for the same order id,
 * so the remainder needs a new invoice number.
 */
export function invoiceStatus(payment: OnChainPayment | undefined, expectedUnits: bigint): InvoiceStatus {
  if (!payment || payment.payer === ZERO_ADDRESS) return "unpaid";
  return payment.amount >= expectedUnits ? "paid" : "underpaid";
}

/* ---------------- Merchant's local invoice book (browser storage) ---------------- */

function storageKey(chainId: number, merchant: string): string {
  return `aevum-invoices:v1:${chainId}:${merchant.toLowerCase()}`;
}

export function loadInvoices(chainId: number, merchant: string): Invoice[] {
  try {
    const raw = localStorage.getItem(storageKey(chainId, merchant));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Invoice[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Insert or replace the invoice with the same number; returns the full list, newest first. */
export function storeInvoice(chainId: number, invoice: Invoice): Invoice[] {
  const rest = loadInvoices(chainId, invoice.merchant).filter(
    (i) => normalizeInvoiceNumber(i.number) !== normalizeInvoiceNumber(invoice.number),
  );
  const next = [invoice, ...rest];
  try {
    localStorage.setItem(storageKey(chainId, invoice.merchant), JSON.stringify(next));
  } catch {
    // Storage blocked (private mode): the invoice still works via its link.
  }
  return next;
}

/** Suggest the next free INV-#### number for the create form. */
export function nextInvoiceNumber(existing: Invoice[]): string {
  const used = new Set(existing.map((i) => normalizeInvoiceNumber(i.number)));
  for (let n = 1; ; n++) {
    const candidate = `INV-${String(n).padStart(4, "0")}`;
    if (!used.has(candidate)) return candidate;
  }
}

/* ---------------- Payment links ---------------- */

/**
 * The payment link carries the invoice details (number, description, amount,
 * merchant, chain) so the payer's page needs no shared database. The order id
 * in the path binds them together: the pay page recomputes it and refuses to
 * collect money for a link whose details don't hash to the order id.
 */
export function paymentLink(origin: string, invoice: Invoice, chainId: number): string {
  const orderId = invoiceOrderId(invoice.merchant, invoice.number);
  const q = new URLSearchParams({
    n: normalizeInvoiceNumber(invoice.number),
    d: invoice.description,
    a: invoice.amount,
    m: invoice.merchant,
    chain: String(chainId),
  });
  // On a static host (GitHub Pages demo) a fresh order id has no file to serve,
  // so the link points at the static /pay/ page and carries the id in the query
  // instead of the path. The details — and the integrity check — are unchanged.
  if (staticExport) return `${origin}${basePath}/pay/?id=${orderId}&${q.toString()}`;
  return `${origin}/pay/${orderId}?${q.toString()}`;
}

export interface InvoiceLinkDetails {
  number: string;
  description: string;
  amount: string;
  merchant: Address;
}

export function parseInvoiceLink(search: URLSearchParams): InvoiceLinkDetails | null {
  const number = search.get("n");
  const description = search.get("d") ?? "";
  const amount = search.get("a");
  const merchant = search.get("m");
  if (!number || !amount || !merchant) return null;
  return { number, description, amount, merchant: merchant as Address };
}

/** True when the link's details really belong to the order id in its path. */
export function verifyInvoiceLink(orderId: string, details: InvoiceLinkDetails): boolean {
  try {
    return invoiceOrderId(details.merchant, details.number).toLowerCase() === orderId.toLowerCase();
  } catch {
    return false;
  }
}
