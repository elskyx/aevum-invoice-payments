import { Suspense } from "react";
import { ReceiptView } from "@/components/ReceiptView";

// One sample page so static exports (GitHub Pages demo) have a shell for this
// route. Real order ids render on demand in a server deployment; on a static
// host the demo's own links use /receipts/?id=<orderId> instead.
export function generateStaticParams() {
  return [{ orderId: "0x0000000000000000000000000000000000000000000000000000000000000000" }];
}

export default async function ReceiptRoute({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  return (
    <Suspense
      fallback={
        <main className="shell">
          <h1>Receipt</h1>
          <p className="lede">Loading receipt…</p>
        </main>
      }
    >
      <ReceiptView orderId={orderId} />
    </Suspense>
  );
}
