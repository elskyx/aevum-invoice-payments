import { Suspense } from "react";
import { PayInvoice } from "@/components/PayInvoice";

// One sample page so static exports (GitHub Pages demo) have a shell for this
// route. Real order ids render on demand in a server deployment; on a static
// host the demo's own links use /pay/?id=<orderId> instead (see paymentLink).
export function generateStaticParams() {
  return [{ orderId: "0x0000000000000000000000000000000000000000000000000000000000000000" }];
}

export default async function PayInvoiceRoute({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  return (
    <Suspense
      fallback={
        <main className="shell">
          <h1>Invoice</h1>
          <p className="lede">Loading invoice details…</p>
        </main>
      }
    >
      <PayInvoice orderId={orderId} />
    </Suspense>
  );
}
