# Invoice Payments — how it works

Built for the **Aevum Builder Challenge #1 (QDay)**, track **Invoice Payments**, on top of the
Aevum Starter Kit (MIT, PQA Labs). The kit's `Checkout` contract is used unchanged; everything
invoice-shaped lives in the web app.

## The flow

1. **Merchant creates an invoice** (`/invoices`): invoice number, description, amount in tUSD8.
   The merchant is the connected wallet — the same address the Checkout pays out to.
2. **The invoice number becomes the order id**:
   `orderId = keccak256("aevum-invoice:v1:<merchant>:<NUMBER>")` (`web/src/lib/invoice.ts`).
   No database is needed to find an invoice again, and a payment link can be *verified*:
   the pay page recomputes the order id from the link's merchant + number and refuses to
   collect money if they don't match.
3. **Merchant shares the payment link or QR code**: `/pay/<orderId>?n=…&d=…&a=…&m=…&chain=…`.
   The link carries the invoice details so the payer needs no account and no shared database.
4. **Payer pays** (`/pay/<orderId>`) in tUSD8 on Aevum testnet, two ways:
   - **Standard**: approve the exact invoice amount, then `Checkout.pay(orderId, amount)`.
   - **Gasless**: sign an EIP-3009 `ReceiveWithAuthorization`; the app's relayer submits
     `Checkout.payWithAuthorization` and pays the gas (payer needs no tQDAY).
5. **Status is read from the chain**, never from local state: both pages poll
   `Checkout.paymentOf(orderId)` and compare the paid amount with the invoice amount —
   **unpaid / paid / underpaid**. The `Paid` event is the receipt; the kit's
   `/receipts/<orderId>` page renders it.

## Why the amount check matters

`Checkout.pay` accepts *any* amount for an order id, and an order id can be paid only once.
So a 0.000001 tUSD8 dust payment would permanently block the real payment and make
`isPaid` lie. Every status in this app therefore compares amounts, and the UI states the
consequence plainly: an underpaid invoice cannot be topped up — the merchant issues a new
invoice number for the remainder.

## The relayer registry (the one server-side addition)

The kit's relayer only submits gasless payments equal to the app's own price for the order
(`priceOf`). Invoice prices are created at runtime, so:

- On invoice creation, the browser POSTs the invoice to `/api/invoices`. The route
  **recomputes the order id from (merchant, number)** and only then stores the price
  (`web/src/lib/invoice-store.ts`, in-memory).
- The relay route now prices an order as `invoicePriceOf(chainId, orderId) ?? priceOf(orderId)`
  — one line changed, all the kit's other rails (simulation, rate limits, daily cap,
  already-paid check) untouched.
- `GET /api/invoices?chainId=…&orderId=…` lets a payer recover invoice details when a link
  arrives without its query string.

**Limitations, honestly**: the registry is in-memory (the same trade-off the kit documents
for its relayer limits). A server restart forgets registered prices — gasless validation for
older invoices then fails closed, Standard mode and all on-chain records are unaffected.
For production, back the registry with a database. The merchant's invoice book is
`localStorage` (per browser, per network); the durable record of payment is on chain.

## Files

| File | What |
| --- | --- |
| `web/src/lib/invoice.ts` | Order-id derivation, link build/parse/verify, status logic, merchant's local invoice book |
| `web/src/lib/invoice-store.ts` | Server-side price registry (in-memory) |
| `web/src/app/api/invoices/route.ts` | Register + look up invoice prices |
| `web/src/app/invoices/page.tsx` | Merchant UI: create invoice, payment link + QR, live status list |
| `web/src/app/pay/[orderId]/page.tsx` | Payer UI: verified invoice, Standard + Gasless payment, live status |
| `web/src/app/api/relay/route.ts` | Kit relayer, extended to price invoice orders (see above) |
| `web/src/components/Header.tsx` | Kit header + an "Invoices" nav entry |
| `web/src/types/qrcode.d.ts` | Minimal typings for the `qrcode` package (link QR codes) |

## Verified locally (fork of Aevum, chain 440050)

- `make check`: contracts compile Shanghai-safe, 11/11 unit tests, 3/3 fork tests, typecheck.
- Standard payment of a 25 tUSD8 invoice: approve + `pay` → `Paid` event, `paymentOf` = 25 tUSD8.
- Gasless payment of a 10 tUSD8 invoice through `/api/relay` → `paymentOf` = 10 tUSD8.
- Registry rejects a price registration whose order id doesn't match (merchant, number).
