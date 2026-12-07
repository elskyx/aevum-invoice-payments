"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { PayInvoice } from "@/components/PayInvoice";

/**
 * Static-host form of the payer's page: /pay/?id=<orderId>&n=…&d=…&a=…&m=…&chain=…
 * A static host (GitHub Pages) can't serve /pay/<orderId> for an order id it
 * has never seen, so the static demo's payment links point here instead. The
 * link still carries every detail, and PayInvoice still recomputes the order
 * id from them before asking for money — the integrity check is identical.
 */
function PayByQuery() {
  const search = useSearchParams();
  return <PayInvoice orderId={search.get("id") ?? ""} />;
}

export default function PayPage() {
  return (
    <Suspense
      fallback={
        <main className="shell">
          <h1>Invoice</h1>
          <p className="lede">Loading invoice details…</p>
        </main>
      }
    >
      <PayByQuery />
    </Suspense>
  );
}
