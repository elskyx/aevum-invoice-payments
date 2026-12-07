"use client";

import { checkoutAbi } from "@aevum-kit/aevum";
import Link from "next/link";
import QRCode from "qrcode";
import { useEffect, useMemo, useState } from "react";
import { formatUnits, parseUnits, type Address, type Hex } from "viem";
import { useAccount, useReadContract } from "wagmi";
import { useToken } from "@/components/useToken";
import { staticExport } from "@/lib/env";
import {
  invoiceOrderId,
  invoiceStatus,
  loadInvoices,
  nextInvoiceNumber,
  normalizeInvoiceNumber,
  paymentLink,
  storeInvoice,
  type Invoice,
} from "@/lib/invoice";
import { useNetwork } from "@/lib/network";
import { short } from "@/lib/order";

/** Live on-chain status of one invoice, polled so a payment shows up on its own. */
function StatusPill({ invoice }: { invoice: Invoice }) {
  const { net } = useNetwork();
  const token = useToken();
  const orderId = invoiceOrderId(invoice.merchant, invoice.number);
  const payment = useReadContract({
    address: net.checkout,
    abi: checkoutAbi,
    functionName: "paymentOf",
    args: [orderId],
    chainId: net.chain.id,
    query: { enabled: Boolean(net.checkout), refetchInterval: 5000 },
  });
  const p = payment.data;
  const expected = parseUnits(invoice.amount, token.decimals);
  const status = invoiceStatus(p ? { payer: p.payer, paidAt: p.paidAt, amount: p.amount } : undefined, expected);
  if (!net.checkout) return <span className="pill">no Checkout</span>;
  if (payment.isLoading) return <span className="pill">checking…</span>;
  if (status === "paid") {
    return (
      <span className="pill">
        <span className="dot" /> Paid {formatUnits(p!.amount, token.decimals)} {token.symbol}
      </span>
    );
  }
  if (status === "underpaid") {
    return (
      <span className="pill" title="A payment arrived but doesn't cover the invoice. Checkout can't accept a second payment for this invoice; issue a new invoice number for the remainder.">
        <span className="dot bad" /> Underpaid {formatUnits(p!.amount, token.decimals)} of {invoice.amount} {token.symbol}
      </span>
    );
  }
  return <span className="pill">Unpaid</span>;
}

export default function InvoicesPage() {
  const { net } = useNetwork();
  const { address, isConnected } = useAccount();
  const token = useToken();

  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [number, setNumber] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [selected, setSelected] = useState<Invoice | null>(null);
  const [qr, setQr] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [registryNote, setRegistryNote] = useState<string | null>(null);

  // The merchant's book is per network + per wallet: reload when either changes.
  useEffect(() => {
    if (!address) {
      setInvoices([]);
      return;
    }
    const list = loadInvoices(net.chain.id, address);
    setInvoices(list);
    setNumber((current) => current || nextInvoiceNumber(list));
  }, [address, net.chain.id]);

  const selectedLink = useMemo(() => {
    if (!selected || typeof window === "undefined") return "";
    return paymentLink(window.location.origin, selected, net.chain.id);
  }, [selected, net.chain.id]);

  useEffect(() => {
    if (!selectedLink) {
      setQr(null);
      return;
    }
    let live = true;
    QRCode.toDataURL(selectedLink, { margin: 1, width: 220 })
      .then((url) => {
        if (live) setQr(url);
      })
      .catch(() => setQr(null));
    return () => {
      live = false;
    };
  }, [selectedLink]);

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setRegistryNote(null);
    if (!address) return setFormError("Connect your wallet first — it becomes the merchant address that gets paid.");
    const normalized = normalizeInvoiceNumber(number);
    if (!normalized) return setFormError("Give the invoice a number, e.g. INV-0001.");
    if (!/^\d+(\.\d{1,6})?$/.test(amount.trim()) || Number(amount) <= 0) {
      return setFormError("Amount must be a positive number with at most 6 decimals (tUSD8).");
    }
    const invoice: Invoice = {
      number: normalized,
      description: description.trim(),
      amount: amount.trim(),
      merchant: address as Address,
      createdAt: Date.now(),
    };
    const orderId = invoiceOrderId(invoice.merchant, invoice.number);
    setInvoices(storeInvoice(net.chain.id, invoice));
    setSelected(invoice);
    setNumber(nextInvoiceNumber(loadInvoices(net.chain.id, address).concat([invoice])));
    setDescription("");
    setAmount("");
    // Register the price with the server so gasless payments can be validated
    // by the relayer. Standard payments don't need this; if it fails we say so.
    // A static host has no server to register with — the payment link carries
    // everything a payer needs, and Standard mode never touches the registry.
    if (staticExport) {
      setRegistryNote("Static demo: no server registry, so payers use Standard mode. The payment link itself carries everything they need.");
      return;
    }
    try {
      const res = await fetch("/api/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chainId: net.chain.id, orderId, number: invoice.number, description: invoice.description, amount: invoice.amount, merchant: invoice.merchant }),
      });
      if (!res.ok) throw new Error();
      setRegistryNote("Registered with the relayer: gasless payment is available for this invoice.");
    } catch {
      setRegistryNote("Note: the relayer registry didn't accept this invoice, so payers should use Standard mode. The payment link itself works either way.");
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(selectedLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard blocked: the link is visible in the text field to copy by hand.
    }
  }

  return (
    <main className="shell">
      <div className="page-head">
        <div>
          <p className="eyebrow">Invoice Payments · Checkout.sol</p>
          <h1>Invoices</h1>
          <p className="lede">
            Create an invoice, share its payment link or QR code, and watch it get paid in {token.symbol} on{" "}
            {net.chain.name}. The invoice number <em>is</em> the order id: status comes straight from the Checkout
            contract, never from this page&apos;s memory.
          </p>
        </div>
      </div>

      {!net.checkout && (
        <div className="card info" style={{ marginTop: 20 }}>
          <h2>No Checkout on this network yet</h2>
          <p className="sub">
            Deploy one first (<span className="mono">make deploy-fork</span> locally, or{" "}
            <span className="mono">make deploy-aevum</span> on testnet) and put its address in{" "}
            <span className="mono">web/.env.local</span>. You can still draft invoices below; their status will read
            “no Checkout” until then.
          </p>
        </div>
      )}

      <div className="row" style={{ marginTop: 24 }}>
        <section className="card stack" aria-label="New invoice" style={{ flex: "1 1 340px" }}>
          <h2>New invoice</h2>
          {!isConnected ? (
            <p className="sub">Connect your wallet (top right) to create invoices. Your address is the merchant that receives every payment.</p>
          ) : (
            <form onSubmit={onCreate} className="stack" style={{ gap: 12 }}>
              <label className="stack" style={{ gap: 6 }}>
                <span>Invoice number</span>
                <input className="field" value={number} onChange={(e) => setNumber(e.target.value)} placeholder="INV-0001" />
              </label>
              <label className="stack" style={{ gap: 6 }}>
                <span>Description</span>
                <input className="field" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Logo design, March" maxLength={140} />
              </label>
              <label className="stack" style={{ gap: 6 }}>
                <span>Amount ({token.symbol})</span>
                <input className="field" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="25.00" inputMode="decimal" />
              </label>
              {formError && <p style={{ color: "var(--bad)" }}>{formError}</p>}
              <button className="btn block" type="submit">
                Create invoice
              </button>
              <p className="sub" style={{ margin: 0 }}>
                Merchant: <span className="mono">{address ? short(address, 10, 6) : "—"}</span>. Reusing a number replaces
                the draft, but an invoice that&apos;s already paid on chain stays paid.
              </p>
            </form>
          )}
        </section>

        <section className="card stack" aria-label="Payment link" style={{ flex: "1 1 340px" }}>
          <h2>Payment link</h2>
          {!selected ? (
            <p className="sub">Create an invoice, or pick one from your list, to get its payment link and QR code.</p>
          ) : (
            <>
              <dl className="kv">
                <dt>Invoice</dt>
                <dd>{selected.number}</dd>
                <dt>Amount</dt>
                <dd>
                  {selected.amount} {token.symbol}
                </dd>
                <dt>Order id</dt>
                <dd>{short(invoiceOrderId(selected.merchant, selected.number), 14, 8)}</dd>
                <dt>Status</dt>
                <dd>
                  <StatusPill invoice={selected} />
                </dd>
              </dl>
              {qr && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={qr} alt={`QR code for invoice ${selected.number} payment link`} width={220} height={220} style={{ borderRadius: 10, background: "#fff" }} />
              )}
              <input className="field" readOnly value={selectedLink} onFocus={(e) => e.target.select()} aria-label="Payment link" />
              <div className="row" style={{ gap: 10 }}>
                <button className="btn secondary" type="button" onClick={copyLink}>
                  {copied ? "Copied" : "Copy link"}
                </button>
                <Link
                  className="btn ghost"
                  href={
                    staticExport
                      ? `/receipts/?id=${invoiceOrderId(selected.merchant, selected.number)}&chain=${net.chain.id}`
                      : `/receipts/${invoiceOrderId(selected.merchant, selected.number)}?chain=${net.chain.id}`
                  }
                >
                  Open receipt page
                </Link>
              </div>
              {registryNote && <p className="sub" style={{ margin: 0 }}>{registryNote}</p>}
            </>
          )}
        </section>
      </div>

      <section className="card stack" aria-label="Your invoices" style={{ marginTop: 24 }}>
        <h2>Your invoices on {net.label}</h2>
        {invoices.length === 0 ? (
          <p className="sub">None yet in this browser. Invoices you create are kept in this browser&apos;s local storage; the on-chain payment record is the durable copy.</p>
        ) : (
          <div className="stack" style={{ gap: 10 }}>
            {invoices.map((inv) => (
              <div key={inv.number} className="row" style={{ alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <div>
                  <strong>{inv.number}</strong> <span style={{ color: "var(--text-muted)" }}>{inv.description || "—"}</span>
                  <div className="mono" style={{ color: "var(--text-muted)", fontSize: 13 }}>
                    {inv.amount} {token.symbol} · {new Date(inv.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="row" style={{ gap: 10, alignItems: "center" }}>
                  <StatusPill invoice={inv} />
                  <button className="btn secondary small" type="button" onClick={() => setSelected(inv)}>
                    Payment link
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
