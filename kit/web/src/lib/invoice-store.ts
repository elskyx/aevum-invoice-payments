import type { Hex } from "viem";

/**
 * Server-side invoice registry (in-memory).
 *
 * Why this exists: the kit's gasless relayer only submits a payment when the
 * amount equals the app's own price for that order (`priceOf`). Invoice prices
 * are created at runtime by merchants, so the relayer needs somewhere
 * server-side to look them up. The merchant's browser registers each invoice
 * here when it is created (POST /api/invoices), after checking — here, again —
 * that the order id really derives from the merchant + invoice number.
 *
 * Demo-grade on purpose, like the relayer's own limits: the map lives in this
 * server process and is lost on restart. A restart never loses money or
 * payment records (those are on chain in Checkout); it only means gasless
 * payment for older invoices stops validating until the merchant re-registers
 * the invoice, and Standard mode keeps working regardless. For a production
 * deployment, back this with a real database.
 */
export interface RegisteredInvoice {
  amount: string;
  merchant: string;
  number: string;
  registeredAt: number;
}

const globalStore = globalThis as unknown as { __aevumInvoices?: Map<string, RegisteredInvoice> };
const invoices: Map<string, RegisteredInvoice> = (globalStore.__aevumInvoices ??= new Map());

function key(chainId: number, orderId: string): string {
  return `${chainId}:${orderId.toLowerCase()}`;
}

export function registerInvoice(chainId: number, orderId: Hex, invoice: RegisteredInvoice): void {
  invoices.set(key(chainId, orderId), invoice);
}

export function lookupInvoice(chainId: number, orderId: string): RegisteredInvoice | undefined {
  return invoices.get(key(chainId, orderId));
}

/** The registered price for an invoice order id, as a decimal string — the invoice twin of `priceOf`. */
export function invoicePriceOf(chainId: number, orderId: string): string | undefined {
  return lookupInvoice(chainId, orderId)?.amount;
}
