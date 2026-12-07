# Paket Submission Aevum QDay — DRAFT (belum submit)

Status: **draft**. Semua teks di bawah siap ditempel ke formulir submission
DoraHacks (dorahacks.io/hackathon/qday) begitu deploy testnet selesai.
Deadline: **11 Des 2026 08:00 UTC (15:00 WIB)**.

## Placeholder yang harus diisi setelah deploy

| Placeholder | Diisi dari |
|---|---|
| `<<CHECKOUT_ADDRESS>>` | Output `make deploy-aevum` (alamat kontrak Checkout di Aevum testnet, chain 44005) |
| `<<DEPLOY_TX_HASH>>` | Tx hash transaksi deploy kontrak yang sama |
| `<<DEPLOY_BLOCK>>` | Nomor blok deploy (untuk env demo + README) |
| `<<PAYMENT_TX_HASH>>` | Tx hash pembayaran invoice tes end-to-end di testnet (wallet payer → Checkout) |
| `<<APPROVE_TX_HASH>>` | (Opsional) tx hash `approve` tUSD8 pada pembayaran tes yang sama |
| `<<REPO_URL>>` | URL repo GitHub publik (repo dibuat & di-push setelah deploy) |
| `<<DEPLOYED_COMMIT>>` | SHA commit persis yang di-deploy & di-push ke repo publik |
| `<<DEMO_URL>>` | URL demo GitHub Pages (hasil rebuild `pages-export` setelah deploy) |
| `<<VIDEO_URL>>` | URL video demo (diunggah user; syarat Submit Build di DoraHacks) |
| `<<EXPLORER_CONTRACT_URL>>` | `https://explorer-test.qday.info/address/<<CHECKOUT_ADDRESS>>` |

Catatan bukti: verifikasi kontrak di explorer Aevum belum berfungsi (dok kit),
jadi bukti integrasi = alamat kontrak + commit + tx hash di bawah.

---

# BAGIAN 1 — Teks submission DoraHacks (bahasa Inggris, tempel apa adanya)

## Project name

Aevum Invoices — Stablecoin Invoice Payments on Aevum Testnet

## Track

Invoice Payments

## Tagline / one-liner

Create an invoice, share a payment link or QR code, get paid in tUSD8 on
Aevum Testnet — with the paid/unpaid proof read straight from the chain.

## Description

### The problem

Freelancers and small online sellers who want to accept stablecoins today
have to paste a raw wallet address into a chat, then manually match incoming
transfers to orders. There is no invoice, no receipt, and no reliable "paid"
state — and a buyer can underpay (or pay dust) without the seller noticing
until much later.

### The solution

Aevum Invoices turns the kit's `Checkout` contract into the invoicing flow
buyers already know from Web2: a link, an amount, a pay button, a receipt.

- A merchant connects a wallet (the wallet **is** the payout address — the
  Checkout contract is deployed with that merchant), creates an invoice
  (number, description, amount), and shares a **payment link or QR code**.
- The invoice's order id is derived deterministically:
  `orderId = keccak256("aevum-invoice:v1:<merchant>:<invoice number>")`.
  The payer's page **recomputes the order id from the details in the link**
  and refuses to collect money if they don't match — a tampered link fails
  loudly instead of silently pointing at a different order.
- The payer pays tUSD8 in one of two modes:
  - **Standard** — approve the exact invoice amount, then `Checkout.pay`.
    Fully client-side; this is the mode the public demo runs.
  - **Gasless** — the payer signs an EIP-3009 authorization and a relayer
    submits `payWithAuthorization` and pays the gas (server deployment; the
    relayer only accepts the exact registered invoice price, validated
    against a server-side registry that re-derives the order id from
    merchant + invoice number before storing a price).
- Status is never trusted from the link or from `isPaid` alone: the app reads
  `Checkout.paymentOf(orderId)` and **compares the amount** against the
  invoice, so an invoice shows **unpaid / paid / underpaid** correctly. A
  dust payment does not settle an invoice — closing the exact hole the
  starter kit warns about. Status polls automatically; the receipt page
  re-verifies everything from the chain, including that a linked transaction
  really emitted the `Paid` event for that order.

### Features

- Invoice creation with deterministic, self-verifying payment links + QR codes
- Link-integrity check: order id recomputed on the payer's page before payment
- Two payment modes: Standard (approve + pay) and Gasless (EIP-3009 + relayer
  with a price-validating invoice registry)
- Amount-aware status (unpaid / paid / underpaid) from `paymentOf`, polled live
- Receipt pages that trust nothing but the chain
- Merchant's invoice book stored locally in the browser (localStorage) —
  no database, no accounts, no custody; funds go straight to the merchant
- Static-host friendly: the demo runs entirely client-side on GitHub Pages

### Architecture

- **Contract**: the starter kit's `Checkout.sol` (MIT, PQA Labs), used
  **unchanged** — one token (tUSD8), one merchant, one payment per order id,
  `Paid` event as the receipt.
- **Invoice layer** (original code in this repo): order-id derivation,
  payment-link format + verification, invoice book (localStorage), status
  logic (`paymentOf` + amount comparison).
- **Web app**: Next.js (App Router) + wagmi/viem + RainbowKit from the
  starter kit; invoice pages under `/invoices`, `/pay/<orderId>`,
  `/receipts/<orderId>`.
- **Relayer (server mode only)**: the kit's `/api/relay`, extended with a
  server-side invoice price registry (`/api/invoices`) so gasless payments
  are validated against the merchant's registered invoice price — the
  registry only stores a price after re-deriving the order id from
  (merchant, invoice number).
- **Demo hosting**: static export on GitHub Pages. A static host has no
  relayer, so the demo runs Standard mode only and says so in the UI; its
  payment links use the `/pay/?id=<orderId>` query form (same details, same
  integrity check).

### How to try the demo

1. Open the live demo: <<DEMO_URL>>
2. Get test tokens from the QDay faucet (Discord `/faucet` in the QDay
   server): tUSD8 to pay with, a little tQDAY for gas.
3. Connect a wallet on Aevum Testnet (chain 44005) and open **Invoices** to
   create an invoice — or open this sample payment link from the test run:
   <<DEMO_URL>>pay/?id=<<SAMPLE_ORDER_ID>>&n=<<SAMPLE_INVOICE_NUMBER>>&a=<<SAMPLE_AMOUNT>>&m=<<CHECKOUT_MERCHANT>>&chain=44005
4. Pay in Standard mode (approve + pay). The page settles itself once the
   payment lands; follow the receipt link for the on-chain proof.

### Aevum testnet proof

- Checkout contract (Aevum Testnet, chain 44005): `<<CHECKOUT_ADDRESS>>`
  — <<EXPLORER_CONTRACT_URL>>
- Deploy transaction: `<<DEPLOY_TX_HASH>>`
- Deployed from commit: `<<DEPLOYED_COMMIT>>` (this repo)
- End-to-end test payment on testnet: approve `<<APPROVE_TX_HASH>>`,
  pay `<<PAYMENT_TX_HASH>>`
- Contract verification on the Aevum explorer is not available yet (per the
  starter-kit docs), so the address + commit + transaction hashes above are
  the integration evidence.

### Links

- Public repo (MIT): <<REPO_URL>>
- Live demo (GitHub Pages): <<DEMO_URL>>
- Demo video: <<VIDEO_URL>>

### Built with

Aevum Starter Kit (MIT, © PQA Labs) — https://github.com/qday-io/aevum-starter-kit
— Next.js, wagmi, viem, RainbowKit, Foundry. The kit's Checkout contract is
used unchanged; the invoice layer on top of it is original code written for
this challenge (build window 16 Nov – 11 Dec 2026).

### Honest limitations

- The merchant's invoice book lives in the browser's localStorage, and the
  gasless price registry is an in-memory server store — both are demo-grade
  and documented as such in the repo; a production version needs a shared
  store.
- An underpaid invoice cannot be topped up (Checkout accepts one payment per
  order id); the UI explains this and tells the payer to ask for a new
  invoice number for the remainder.
- Testnet only. tUSD8 is a test token with no value.

---

# BAGIAN 2 — Draf README untuk repo GitHub publik

> Tempel sebagai `README.md` di root repo publik. Struktur repo publik =
> isi `~/workspace/aevum-qday/` saat ini (dengan `kit/` di dalamnya) —
> **tanpa** `deployer-wallet.txt`, tanpa `web/.env.local`, tanpa file
> kredensial apa pun. Lisensi MIT dari starter kit (`kit/LICENSE`) wajib
> dipertahankan.

```markdown
# Aevum Invoices — stablecoin invoice payments on QDay Aevum Testnet

A simple invoice checkout for small merchants: create an invoice, share a payment link or QR
code, get paid in **tUSD8** on **Aevum Testnet (chain 44005)**, and watch the payment settle —
with the proof read straight from the chain.

Built for the **Aevum Builder Challenge #1 (QDay × DoraHacks)**, track **Invoice Payments**.
Based on the [Aevum Starter Kit](https://github.com/qday-io/aevum-starter-kit) (MIT, © PQA Labs);
the kit's `Checkout` contract is used unchanged, and the invoice layer on top of it is original
code in this repo. License: MIT (see `kit/LICENSE`, kept from the starter kit).

> Testnet only. tUSD8 is a test token with no value.

## Live demo

<<DEMO_URL>> — a static build (GitHub Pages) running in Standard payment mode;
gasless mode needs the server relayer and is available in a server deployment
(see "Run it locally" / the design notes in `kit/INVOICES.md`).

Demo video: <<VIDEO_URL>>

## Testnet deployment (proof of Aevum integration)

- **Checkout contract**: `<<CHECKOUT_ADDRESS>>` on Aevum Testnet (chain 44005)
  — <<EXPLORER_CONTRACT_URL>>
- **Deploy transaction**: `<<DEPLOY_TX_HASH>>` (block <<DEPLOY_BLOCK>>)
- **Deployed commit**: `<<DEPLOYED_COMMIT>>`
- **End-to-end test payment**: approve `<<APPROVE_TX_HASH>>` · pay `<<PAYMENT_TX_HASH>>`

Contract verification on the Aevum explorer isn't available yet, per the kit
docs, so the address + the exact deployed commit + the transaction hashes are
the evidence.

## The problem

Freelancers and small online sellers who want to accept stablecoins today have to paste a raw
wallet address into chat, then manually match incoming transfers to orders — no invoice, no
receipt, no reliable "paid" state. This app turns that into the flow buyers already know from
Web2 invoicing: a link, an amount, a pay button, a receipt.

## How it works

    Merchant (wallet = payout address)
      └─ /invoices → create invoice (number, description, amount)
            orderId = keccak256("aevum-invoice:v1:<merchant>:<NUMBER>")
      └─ share payment link / QR  →  /pay/<orderId>?n=…&d=…&a=…&m=…&chain=44005
    Payer opens the link
      └─ page re-derives the order id from (merchant, number) → link integrity check
      └─ pays tUSD8 via Checkout.sol — Standard (approve + pay) or Gasless (EIP-3009 signature,
         relayer submits, payer needs no gas)
      └─ status polls Checkout.paymentOf(orderId): unpaid / paid / underpaid (amount compared,
         never isPaid alone) → receipt page renders the Paid event

Design notes and honest limitations (in-memory price registry for the gasless relayer,
localStorage merchant book, underpaid invoices can't be topped up because an order id can be
paid only once): see [`kit/INVOICES.md`](kit/INVOICES.md).

## Run it locally (no funds, no accounts)

Requirements: Node 22+, pnpm, Foundry. From `kit/`:

    make install   # submodules + pnpm packages
    make check     # compile (Shanghai-checked) + unit tests + fork tests + typecheck

    # terminal 1: local fork of Aevum testnet (chain 440050) on 127.0.0.1:8555
    make fork
    # terminal 2:
    make deploy-fork                                  # prints the Checkout address
    make deal TO=<your wallet address>                # 100 tUSD8 + 10 tQDAY on the fork
    cp web/.env.example web/.env.local                # NEXT_PUBLIC_NETWORKS=fork,aevum,
                                                      # NEXT_PUBLIC_CHECKOUT_FORK=<address above>
    make dev                                          # http://localhost:3000 → "Invoices"

## Deploy your own Checkout to Aevum Testnet

1. Create a **test-only** wallet; import it as an encrypted keystore:
   `cast wallet import aevum-deployer --interactive`.
2. Fund it from the faucet — Discord `/faucet` in the QDay server (1 tQDAY + 5 tUSD8, no
   mainnet balance needed) or the web faucet (needs a little mainnet ETH/USDT/USDC).
3. `make deploy-aevum ACCOUNT=aevum-deployer` (optionally `MERCHANT=0x…`), then set
   `NEXT_PUBLIC_CHECKOUT_AEVUM` and `NEXT_PUBLIC_NETWORKS=aevum` and host the web app
   (the relayer needs its own test wallet in `RELAYER_PRIVATE_KEY`, set on the host only).
   For a static demo on GitHub Pages, `scripts/build-pages-export.sh` in this repo
   builds the Standard-mode-only export.

## Repo layout

- `kit/` — the full app (starter kit + invoice layer). Start with `kit/README.md` (kit docs)
  and `kit/INVOICES.md` (this project's design).
- `pages-export/` — the static GitHub Pages build of the demo (see its `BUILD.md`).
- `scripts/build-pages-export.sh` — rebuilds that static export.
```

---

# BAGIAN 3 — Checklist submit (urut, setelah faucet cair)

1. [ ] Import keystore deployer → `make deploy-aevum ACCOUNT=aevum-deployer`
       → isi `<<CHECKOUT_ADDRESS>>`, `<<DEPLOY_TX_HASH>>`, `<<DEPLOY_BLOCK>>`.
2. [ ] Bayar 1 invoice tes end-to-end di testnet (wallet payer kedua) →
       isi `<<PAYMENT_TX_HASH>>` (+ `<<APPROVE_TX_HASH>>`, sample link demo).
3. [ ] Rebuild demo statis dengan alamat asli (perintah di
       `pages-export/BUILD.md`) → terbitkan ke GitHub Pages → isi `<<DEMO_URL>>`.
4. [ ] Buat repo GitHub publik dari draf README Bagian 2 (cek: tidak ada
       `.env.local`, keypair, atau kredensial di seluruh riwayat commit) →
       isi `<<REPO_URL>>` + `<<DEPLOYED_COMMIT>>`.
5. [ ] Rekam & unggah video demo → isi `<<VIDEO_URL>>`.
6. [ ] Cocokkan sekali lagi checklist di halaman DoraHacks asli (aturan
       DoraHacks menang atas dok kit), lalu submit sebelum
       **11 Des 2026 15:00 WIB**.
