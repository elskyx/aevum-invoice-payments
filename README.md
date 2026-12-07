# Aevum Invoices — stablecoin invoice payments on QDay Aevum Testnet

A simple invoice checkout for small merchants: create an invoice, share a payment link or QR
code, get paid in **tUSD8** on **Aevum Testnet (chain 44005)**, and watch the payment settle —
with the proof read straight from the chain.

Built for the **Aevum Builder Challenge #1 (QDay × DoraHacks)**, track **Invoice Payments**.
Based on the [Aevum Starter Kit](https://github.com/qday-io/aevum-starter-kit) (MIT, © PQA Labs);
the kit's `Checkout` contract is used unchanged, and the invoice layer on top of it is original
code in this repo. License: MIT (see `kit/LICENSE`, kept from the starter kit).

> Testnet only. tUSD8 is a test token with no value.

## The problem

Freelancers and small online sellers who want to accept stablecoins today have to paste a raw
wallet address into chat, then manually match incoming transfers to orders — no invoice, no
receipt, no reliable "paid" state. This app turns that into the flow buyers already know from
Web2 invoicing: a link, an amount, a pay button, a receipt.

## How it works

```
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
```

Design notes and honest limitations (in-memory price registry for the gasless relayer,
localStorage merchant book, underpaid invoices can't be topped up because an order id can be
paid only once): see [`kit/INVOICES.md`](kit/INVOICES.md).

## Run it locally (no funds, no accounts)

Requirements: Node 22+, pnpm, Foundry. From `kit/`:

```bash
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
```

(On this sandbox VM, forge/anvil need the egress proxy: `HTTPS_PROXY=http://198.19.0.1:3128`.)

## Deploy to Aevum Testnet (remaining steps)

1. Create a **test-only** wallet; import it as an encrypted keystore:
   `cast wallet import aevum-deployer --interactive`.
2. Fund it from the faucet — Discord `/faucet` in the QDay server (1 tQDAY + 5 tUSD8, no
   mainnet balance needed) or the web faucet (needs a little mainnet ETH/USDT/USDC).
3. `make deploy-aevum ACCOUNT=aevum-deployer` (optionally `MERCHANT=0x…`), then set
   `NEXT_PUBLIC_CHECKOUT_AEVUM` and `NEXT_PUBLIC_NETWORKS=aevum` and host the web app
   (the relayer needs its own test wallet in `RELAYER_PRIVATE_KEY`, set on the host only).
4. Pay one real invoice end-to-end on testnet and keep the transaction hashes.

**Testnet deployment status: NOT YET DONE** — contract address and tx hashes will be added
here once deployed. (Contract verification on the Aevum explorer isn't available yet, per the
kit docs, so addresses + the exact deployed commit are the evidence.)

## Repo layout

- `kit/` — the full app (starter kit + invoice layer). Start with `kit/README.md` (kit docs)
  and `kit/INVOICES.md` (this project's design).
- `NOTES.md` — working notes: verified challenge rules, local verification log, and the exact
  remaining steps to deploy + submit on DoraHacks before **2026-12-11 08:00 UTC**.
