"use client";

import { authorizationWindow, checkoutAbi, checkoutTypedData, erc20Abi, txUrl } from "@aevum-kit/aevum";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { formatUnits, isHex, parseUnits, type Hash, type Hex } from "viem";
import { useAccount, useConfig, useReadContract } from "wagmi";
import { readContract, signTypedData, simulateContract, waitForTransactionReceipt, writeContract } from "wagmi/actions";
import { useToken } from "@/components/useToken";
import { gaslessEnabled, networkByChainId, staticExport } from "@/lib/env";
import { explain } from "@/lib/errors";
import {
  invoiceStatus,
  parseInvoiceLink,
  verifyInvoiceLink,
  type InvoiceLinkDetails,
} from "@/lib/invoice";
import { useNetwork } from "@/lib/network";
import { short } from "@/lib/order";

type Mode = "gasless" | "standard";
type Phase = "idle" | "working" | "done" | "error";

/**
 * The payer's page. Everything it needs arrives in the link (invoice number,
 * description, amount, merchant) — and the page proves the link is honest by
 * recomputing the order id from those details before asking for any money.
 * Payment status is read from Checkout.paymentOf and polled, so this page
 * settles itself once the payment lands, whoever sent it.
 *
 * Rendered by both the /pay/<orderId> route and — on static hosts, where a
 * fresh order id has no file to serve — the /pay/?id=<orderId> route.
 */
export function PayInvoice({ orderId }: { orderId: string }) {
  const { net: appNet } = useNetwork();
  const search = useSearchParams();
  // Like the kit's receipt page, the link carries its chain.
  const net = networkByChainId(Number(search.get("chain"))) ?? appNet;
  const appChain = net.chain;
  const checkoutAddress = net.checkout;
  const hasExplorer = net.hasExplorer;
  const validOrder = isHex(orderId) && orderId.length === 66;

  const config = useConfig();
  const { address, isConnected, chainId } = useAccount();
  const onChain = isConnected && chainId === appChain.id;
  const token = useToken();

  const [details, setDetails] = useState<InvoiceLinkDetails | null>(null);
  const [detailsMissing, setDetailsMissing] = useState(false);
  const [mode, setMode] = useState<Mode>("standard");
  const [phase, setPhase] = useState<Phase>("idle");
  const [error, setError] = useState<string | null>(null);
  const [txHash, setTxHash] = useState<Hash | null>(null);

  // Details come from the link; if they were stripped, ask the registry.
  useEffect(() => {
    const fromLink = parseInvoiceLink(search);
    if (fromLink) {
      setDetails(fromLink);
      return;
    }
    if (!validOrder) return;
    if (staticExport) {
      // No server on a static host, so there is no registry to ask.
      setDetailsMissing(true);
      return;
    }
    let live = true;
    fetch(`/api/invoices?chainId=${appChain.id}&orderId=${orderId}`)
      .then(async (res) => {
        if (!res.ok) throw new Error();
        const data = (await res.json()) as { amount: string; merchant: `0x${string}`; number: string };
        if (live) setDetails({ number: data.number, description: "", amount: data.amount, merchant: data.merchant });
      })
      .catch(() => {
        if (live) setDetailsMissing(true);
      });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderId, appChain.id]);

  const linkOk = details ? verifyInvoiceLink(orderId, details) : null;

  const relay = useQuery({
    queryKey: ["relay-status", appChain.id],
    queryFn: async () => (await fetch(`/api/relay?chainId=${appChain.id}`)).json() as Promise<{ enabled: boolean }>,
    // The relayer is a server route: never call it from a static build, and
    // don't probe for it when gasless was switched off at build time.
    enabled: gaslessEnabled && !staticExport,
  });
  useEffect(() => {
    if (relay.data) setMode(relay.data.enabled ? "gasless" : "standard");
  }, [relay.data]);

  const payment = useReadContract({
    address: checkoutAddress,
    abi: checkoutAbi,
    functionName: "paymentOf",
    args: validOrder ? [orderId as Hex] : undefined,
    chainId: appChain.id,
    query: { enabled: validOrder && Boolean(checkoutAddress), refetchInterval: 4000 },
  });
  const p = payment.data;
  const expected = details ? parseUnits(details.amount, token.decimals) : 0n;
  const status = invoiceStatus(p ? { payer: p.payer, paidAt: p.paidAt, amount: p.amount } : undefined, expected);

  const balance = useReadContract({
    address: token.address,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    chainId: appChain.id,
    query: { enabled: onChain && Boolean(token.address) },
  });
  const enoughBalance = balance.data === undefined || balance.data >= expected;
  const busy = phase === "working";

  async function assertUnpaid() {
    if (!checkoutAddress || !validOrder) return;
    const paid = await readContract(config, {
      address: checkoutAddress,
      abi: checkoutAbi,
      functionName: "isPaid",
      args: [orderId as Hex],
      chainId: appChain.id,
    });
    if (paid) throw new Error("This invoice already has a payment recorded. Ask the merchant before paying anything else.");
  }

  async function payGasless(): Promise<Hash> {
    if (!address || !checkoutAddress || !token.address || !details) throw new Error("Connect your wallet first.");
    await assertUnpaid();
    const nonce = await readContract(config, {
      address: checkoutAddress,
      abi: checkoutAbi,
      functionName: "authorizationNonce",
      args: [orderId as Hex],
      chainId: appChain.id,
    });
    const { validAfter, validBefore } = authorizationWindow(600);
    const signature = await signTypedData(config, {
      account: address,
      ...checkoutTypedData(appChain.id, token.address, {
        from: address,
        to: checkoutAddress,
        value: expected,
        validAfter,
        validBefore,
        nonce,
      }),
    });
    const res = await fetch("/api/relay", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chainId: appChain.id,
        orderId,
        from: address,
        amount: expected.toString(),
        validAfter: validAfter.toString(),
        validBefore: validBefore.toString(),
        signature,
      }),
    });
    const data = (await res.json()) as { hash?: Hash; error?: string };
    if (!res.ok || !data.hash) throw new Error(data.error ?? "The relayer didn't accept the payment. Try Standard mode.");
    return data.hash;
  }

  async function payStandard(): Promise<Hash> {
    if (!address || !checkoutAddress || !token.address || !details) throw new Error("Connect your wallet first.");
    await assertUnpaid();
    const allowance = await readContract(config, {
      address: token.address,
      abi: erc20Abi,
      functionName: "allowance",
      args: [address, checkoutAddress],
      chainId: appChain.id,
    });
    if (allowance < expected) {
      const approveHash = await writeContract(config, {
        address: token.address,
        abi: erc20Abi,
        functionName: "approve",
        args: [checkoutAddress, expected],
        chainId: appChain.id,
      });
      await waitForTransactionReceipt(config, { hash: approveHash, chainId: appChain.id });
    }
    const { request } = await simulateContract(config, {
      account: address,
      address: checkoutAddress,
      abi: checkoutAbi,
      functionName: "pay",
      args: [orderId as Hex, expected],
      chainId: appChain.id,
    });
    return writeContract(config, request);
  }

  async function onPay() {
    setError(null);
    setPhase("working");
    try {
      const hash = mode === "gasless" ? await payGasless() : await payStandard();
      setTxHash(hash);
      const receipt = await waitForTransactionReceipt(config, { hash, chainId: appChain.id });
      if (receipt.status !== "success") throw new Error("The transaction reverted on chain. Nothing was charged.");
      setPhase("done");
      payment.refetch();
      balance.refetch();
    } catch (e) {
      setError(explain(e));
      setPhase("error");
    }
  }

  if (!validOrder) {
    return (
      <main className="shell">
        <h1>Invoice not found</h1>
        <p className="lede">That payment link isn&apos;t valid. Invoice ids are 32-byte hex values (0x + 64 characters).</p>
      </main>
    );
  }

  const receiptHref = staticExport ? `/receipts/?id=${orderId}&chain=${appChain.id}` : `/receipts/${orderId}?chain=${appChain.id}`;

  return (
    <main className="shell">
      <div className="page-head">
        <div>
          <p className="eyebrow">Invoice Payments · {net.chain.name}</p>
          <h1>{details ? `Invoice ${details.number}` : "Invoice"}</h1>
          <p className="lede">Pay this invoice in {token.symbol}. The payment goes straight to the merchant through the Checkout contract; this page reads the result back from the chain.</p>
        </div>
      </div>

      <div className="row" style={{ marginTop: 24 }}>
        <section className="card stack" aria-label="Invoice details" style={{ flex: "1 1 340px" }}>
          <h2>Amount due</h2>
          {detailsMissing ? (
            <p className="sub">
              This link is missing its invoice details, and the server doesn&apos;t have this invoice registered, so
              there is nothing safe to pay here. Ask the merchant for a fresh payment link.
            </p>
          ) : !details ? (
            <p className="sub">Loading invoice details…</p>
          ) : (
            <>
              <div className="num" style={{ fontSize: 34, fontWeight: 700 }}>
                {details.amount} {token.symbol}
              </div>
              <dl className="kv">
                <dt>For</dt>
                <dd style={{ fontFamily: "inherit" }}>{details.description || "—"}</dd>
                <dt>Merchant</dt>
                <dd>{short(details.merchant, 10, 6)}</dd>
                <dt>Order id</dt>
                <dd>{short(orderId, 14, 8)}</dd>
                <dt>Link check</dt>
                <dd style={{ fontFamily: "inherit" }}>
                  {linkOk ? "Verified — the details in this link hash to this order id." : "FAILED — these details don't belong to this order id. Do not pay."}
                </dd>
              </dl>
              {status === "paid" && (
                <p>
                  <span className="pill">
                    <span className="dot" /> Paid {formatUnits(p!.amount, token.decimals)} {token.symbol} by {short(p!.payer, 8, 6)}
                  </span>{" "}
                  <Link href={receiptHref}>View receipt</Link>
                </p>
              )}
              {status === "underpaid" && (
                <p style={{ color: "var(--warn)" }}>
                  A payment of {formatUnits(p!.amount, token.decimals)} {token.symbol} is recorded, but it doesn&apos;t
                  cover this invoice — and Checkout won&apos;t accept a second payment for the same invoice. Ask the
                  merchant to issue a new invoice number for the remainder.
                </p>
              )}
              {txHash && hasExplorer && (
                <p className="sub">
                  Transaction:{" "}
                  <a href={txUrl(txHash)} target="_blank" rel="noreferrer">
                    {short(txHash, 12, 8)}
                  </a>
                </p>
              )}
            </>
          )}
        </section>

        <section className="card stack" aria-label="Pay" style={{ flex: "1 1 340px" }}>
          <h2>Pay</h2>
          {!checkoutAddress ? (
            <p className="sub">No Checkout contract is configured for this network yet, so there is nothing to pay through. The merchant needs to deploy one first.</p>
          ) : status === "paid" ? (
            <p className="sub">This invoice is settled. Nothing more to do — the receipt link on the left has the on-chain proof.</p>
          ) : (
            <>
              {gaslessEnabled ? (
                <>
                  <div className="row" style={{ gap: 8 }}>
                    <button type="button" className={`btn small ${mode === "gasless" ? "" : "secondary"}`} onClick={() => setMode("gasless")} disabled={busy}>
                      Gasless (sign only)
                    </button>
                    <button type="button" className={`btn small ${mode === "standard" ? "" : "secondary"}`} onClick={() => setMode("standard")} disabled={busy}>
                      Standard (approve + pay)
                    </button>
                  </div>
                  <p className="sub">
                    {mode === "gasless"
                      ? "You sign an EIP-3009 authorization; the merchant's relayer submits it and pays the gas. You need no tQDAY."
                      : "Two transactions from your wallet: approve exactly the invoice amount, then pay. You pay the (tiny) gas."}
                  </p>
                </>
              ) : (
                <p className="sub">
                  This demo is hosted as a static site, so payments run in Standard mode: two transactions from your
                  wallet — approve exactly the invoice amount, then pay; you pay the (tiny) gas. Gasless mode needs the
                  server relayer, which a static site can&apos;t run — see the project README.
                </p>
              )}
              {!enoughBalance && details && (
                <p style={{ color: "var(--warn)" }}>
                  Your balance is below {details.amount} {token.symbol} on this network.
                </p>
              )}
              {error && <p style={{ color: "var(--bad)" }}>{error}</p>}
              <button
                className="btn block big"
                type="button"
                onClick={onPay}
                disabled={!isConnected || !onChain || !details || linkOk === false || busy || !enoughBalance}
              >
                {!isConnected
                  ? "Connect a wallet to pay"
                  : !onChain
                    ? `Switch to ${appChain.name} to pay`
                    : busy
                      ? "Working — check your wallet…"
                      : phase === "error"
                        ? "Try again"
                        : details
                          ? `Pay ${details.amount} ${token.symbol}`
                          : "Pay"}
              </button>
              <p className="sub" style={{ margin: 0 }}>
                Status on this page polls the contract every few seconds, so it updates by itself when a payment lands.
              </p>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
