"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { ReceiptView } from "@/components/ReceiptView";

/**
 * Static-host form of the receipt page: /receipts/?id=<orderId>&chain=…&tx=…
 * A static host (GitHub Pages) can't serve /receipts/<orderId> for an order id
 * it has never seen, so the static demo's receipt links point here instead.
 */
function ReceiptByQuery() {
  const search = useSearchParams();
  return <ReceiptView orderId={search.get("id") ?? ""} />;
}

export default function ReceiptsPage() {
  return (
    <Suspense
      fallback={
        <main className="shell">
          <h1>Receipt</h1>
          <p className="lede">Loading receipt…</p>
        </main>
      }
    >
      <ReceiptByQuery />
    </Suspense>
  );
}
