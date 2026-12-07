# Aevum Builder Challenge #1 (QDay) — Catatan Kerja

Diperbarui: 2026-12-07 (WIB). Status: persiapan lokal. **Belum** registrasi, **belum** deploy testnet, **belum** submit.

## 1. Verifikasi aturan

Sumber: dokumentasi resmi starter kit (aevum-starter-kit.vercel.app/docs), halaman resmi
qday.io/builder-challenge dan qday.io/news/aevum-builder-challenge-1, serta mirror konten
DoraHacks di hackathonradar.com. Halaman DoraHacks langsung (dorahacks.io/hackathon/qday)
tidak berhasil diambil teksnya dari sesi ini — aturan di bawah konsisten di semua sumber
resmi lain, dan dok kit sendiri menyatakan aturan final ada di halaman DoraHacks.

- **Nama**: Aevum Builder Challenge #1, diselenggarakan QDay / PQA Labs, submit via DoraHacks.
- **Hadiah**: total $1.500 USDT — 1st $800, 2nd $500, 3rd $200. Gratis, fully online.
- **KYC/ID**: **Tidak ditemukan syarat KYC/verifikasi identitas** untuk ikut maupun menerima
  hadiah di semua sumber resmi yang diperiksa. Satu-satunya catatan: "prizes are subject to
  eligibility checks" (cek kelayakan umum, tidak dirinci sebagai KYC). Registrasi cukup akun
  DoraHacks. Faucet Discord tidak butuh saldo mainnet; faucet web butuh saldo kecil ETH/USDT/
  USDC di mainnet Ethereum (itu syarat faucet, bukan KYC).
- **Peserta**: solo atau tim 2–4 orang (dibentuk sebelum event). Semua anggota tim harus
  terdaftar dan tercantum di submission.
- **Build window**: 16 Nov 2026 06:00 UTC – 11 Des 2026. Semua kode inti harus ditulis dalam
  window ini. Boilerplate/template/library standar boleh dipakai bila lisensinya mengizinkan.
- **Deadline submit**: **11 Des 2026 08:00 UTC** (16:00 HKT / 15:00 WIB). Terlambat = ditolak.
  Judging 12–14 Des; Demo Day & pemenang 15 Des 06:00 UTC (top 5 presentasi live 3–5 menit
  via video call, tidak boleh diganti rekaman).
- **Track yang dipilih**: Invoice Payments — orderId = invoice id; `Checkout.paymentOf(orderId)`
  untuk status; event `Paid` adalah receipt.
- **Syarat submission** (delivery package di halaman submit DoraHacks):
  1. Repo GitHub **publik**, kode bersih/terbaca, lisensi open-source permisif (MIT/Apache-2.0).
  2. Bukti integrasi Aevum: kontrak berjalan di Aevum testnet (chain 44005) — alamat kontrak
     + link explorer, link ke commit persis yang di-deploy, dan beberapa **tx hash** testnet
     yang menunjukkan app bekerja. Aktivitas di chain lain tidak dihitung.
  3. Live deployment: demo yang bekerja / prototype interface / Docker image.
  4. Dokumentasi: problem, arsitektur, workflow inti, teknologi; README harus bisa diikuti
     orang asing untuk menjalankan proyek.
  5. Tidak ada private key/.env/API key di repo maupun riwayat commit. Demo link harus bisa
     dibuka tanpa login.
- **Starter kit resmi**: MIT, © PQA Labs — https://github.com/qday-io/aevum-starter-kit
  (Checkout.sol + Next.js app + Makefile + packages/aevum + examples). Boleh dibangun di
  atasnya; wajib mempertahankan LICENSE kit dan kredit di README ("Based on Aevum Starter
  Kit (MIT, PQA Labs)").
- **Kriteria judging** (bobot dari halaman challenge): UX & presentasi 15, demo 10,
  dokumentasi 10, inovasi 20, kualitas teknis & integrasi platform 15, utilitas nyata 15,
  keamanan/kontrol 15.

## 2. Fakta teknis jaringan (dari dok kit)

- Chain ID **44005**, RPC `https://rpc-test.qday.info` (HTTPS saja, tanpa WebSocket).
- Explorer: explorer-test.qday.info — **verifikasi kontrak di explorer belum berfungsi**,
  jadi `forge verify-contract` akan gagal; cantumkan alamat + commit di README/submission.
- EVM = **Shanghai**. Bytecode Cancun (MCOPY/TSTORE/TLOAD/blob) deploy tapi revert
  "invalid opcode". `make build` menjalankan tools/check-shanghai.mjs. Hindari kontrak
  OpenZeppelin varian *Transient. Anvil lokal wajib `--hardfork shanghai` (Makefile sudah).
- tUSD8: `0x456569838f1d43009A91ebA4263147Afd7233483`, 6 desimal, EIP-2612 permit +
  EIP-3009. Domain EIP-712: name "tUSD8", version "2". Gas token tQDAY (18 desimal, ±1 gwei).
- `eth_getLogs` maksimal rentang 1.000 blok → pakai `getLogsChunked` dari @aevum-kit/aevum.
- Transaksi legacy (type 0) adalah pilihan aman untuk script/relayer.
- Checkout.sol: satu token + satu merchant (immutable). Tiap orderId hanya bisa dibayar
  sekali. Dana langsung ke merchant. **Peringatan kit**: siapa pun bisa `pay(orderId, 1)`
  untuk jumlah debu — jangan percaya `isPaid` saja; selalu bandingkan `paymentOf().amount`
  dengan harga invoice.
- Relayer kit (gasless) hanya mau submit pembayaran sebesar `priceOf(orderId)` persis —
  app invoice kita memperluas ini lewat registry invoice server-side (lihat bagian 4).

## 3. Yang sudah dikerjakan & terverifikasi lokal (2026-12-07)

Toolchain di VM ini: Node v24.22.1, pnpm 12.26.0 (kit memakai pnpm 10.8.1 via packageManager),
Foundry forge/cast/anvil 1.10.1 (baru diinstall via foundryup di ~/.foundry).

- Clone: `git clone --recursive https://github.com/qday-io/aevum-starter-kit.git` ke
  `~/workspace/aevum-qday/kit/` (termasuk submodule forge-std + openzeppelin-contracts).
- `make install` ✅ (pnpm install selesai; ada peringatan "pnpm approve-builds" untuk
  beberapa dependency — tidak menghalangi typecheck/dev di bawah).
- `make check` ✅ PENUH:
  - `forge build` + check-shanghai: 4 bytecode blobs Shanghai-safe ✅
  - Unit test Checkout: 11/11 pass ✅
  - Fork test vs tUSD8 asli: 3/3 pass ✅ (butuh env proxy VM: HTTPS_PROXY=http://198.19.0.1:3128;
    tanpa proxy, request pertama ke RPC timeout)
  - `pnpm -r typecheck` ✅ (web + examples)
- Fork lokal jalan: `make fork` → anvil fork Aevum di 127.0.0.1:8555, chain ID 440050 ✅
- `make deploy-fork` ✅ → Checkout di **0x47c9236ea1409F20c471C76e43Fe3C850fe056ea** (fork lokal,
  dari alamat throwaway — alamat ini TIDAK berlaku di testnet asli).
- `make deal TO=0xf39F…2266` (akun anvil #0, publik) ✅ → saldo 100 tUSD8 di fork.
- `web/.env.local` dibuat (ter-gitignore): NEXT_PUBLIC_NETWORKS=fork,aevum,
  NEXT_PUBLIC_CHECKOUT_FORK=<alamat fork di atas>, RELAYER_PRIVATE_KEY = private key PUBLIK
  anvil #0 (khusus lokal, sesuai dok kit; BUKAN wallet asli).
- Web app jalan lokal: `make dev` → GET / = 200, GET /invoices = 200.
- **E2E invoice di fork (semua lolos)**:
  - Registry API: POST /api/invoices (INV-0001, 25 tUSD8) → 200; GET → data cocok;
    POST dengan nomor yang tidak cocok dengan orderId → 400 (binding merchant+nomor jalan).
  - Pembayaran Standar: approve + `pay(orderId, 25 tUSD8)` → event Paid terbit,
    `paymentOf` = (payer, timestamp, 25000000) → status "paid". Halaman /pay/<orderId> = 200.
  - Pembayaran Gasless: registrasi INV-0002 (10 tUSD8) → tanda tangan EIP-3009 →
    POST /api/relay → 200 + tx hash → `paymentOf` = 10 tUSD8 dari payer. Patch relayer
    (invoicePriceOf ?? priceOf) terbukti bekerja end-to-end.
- Kode yang ditambah/diubah (semua di kit/): baru — web/src/lib/invoice.ts,
  web/src/lib/invoice-store.ts, web/src/app/api/invoices/route.ts,
  web/src/app/invoices/page.tsx, web/src/app/pay/[orderId]/page.tsx,
  web/src/types/qrcode.d.ts, INVOICES.md. Diubah — web/src/app/api/relay/route.ts
  (1 logika harga + import), web/src/components/Header.tsx (nav "Invoices"),
  web/package.json (dependensi qrcode 1.5.3 untuk QR link pembayaran).
  Typecheck web + examples ✅ setelah semua perubahan.
- Dua quirks sandbox yang tercatat:
  1. `pnpm add` gagal menulis lockfile (EPERM chown pada file temp lockfile di VM ini).
     Solusi: qrcode 1.5.3 dideklarasikan manual di web/package.json dan di-link dari pnpm
     store yang sudah ada (paketnya memang sudah ada sebagai dependensi transitif
     @reown/appkit-ui). Di mesin normal, `pnpm install` akan menyelesaikannya dari registry.
     Lockfile repo saat ini belum memuat qrcode sebagai dependensi langsung web.
  2. Jangan pernah menyalin private key dengan mata: satu karakter salah (e/a) dari key
     anvil #1 membuat alamat turunannya berbeda total dan simulasi gagal "exceeds balance".
     Ambil key secara programatis dari log anvil. (Key anvil bersifat publik & lokal saja.)

## 4. App Invoice Payments (kode orisinal di atas kit)

Struktur dan keputusan desain: lihat README.md proyek dan kit/INVOICES.md.
Ringkasan: merchant connect wallet → buat invoice (nomor, deskripsi, jumlah) →
orderId = keccak256("aevum-invoice:v1:<merchant>:<NOMOR>") → link bayar + QR →
payer buka link, verifikasi integritas link (orderId dihitung ulang dari nomor+merchant),
bayar tUSD8 (standar approve+pay, atau gasless EIP-3009 via relayer) → status dibaca dari
`Checkout.paymentOf(orderId)` dan dibandingkan jumlahnya (paid / underpaid / unpaid),
dipolling berkala. Metadata invoice disimpan lokal di browser merchant (localStorage) +
registry in-memory server agar relayer bisa memvalidasi harga invoice (demo-grade;
catatan keterbatasan ada di README).

## 5. Sisa langkah menuju deploy + submit (BUTUH wallet/akun — belum dilakukan)

1. **Buat wallet test khusus** (jangan pakai wallet bernilai apa pun):
   `cast wallet new` atau wallet baru di MetaMask. Simpan seed/private key di tempat aman
   milik pengguna sendiri — jangan pernah ditempel ke chat/repo.
2. **Import keystore terenkripsi**: `cast wallet import aevum-deployer --interactive`,
   lalu `cast wallet address --account aevum-deployer`.
3. **Faucet** ke alamat deployer:
   - Discord (disarankan, tanpa syarat saldo mainnet): join Discord QDay → react ✅ di
     #verify → `/faucet <alamat>` → dapat 1 tQDAY + 5 tUSD8 (sekali per akun Discord &
     per alamat).
   - Atau web faucet faucet.qday.info (syarat: alamat memegang sedikit ETH/USDT/USDC di
     mainnet Ethereum; klaim tQDAY 5 per 24 jam per alamat menurut halaman challenge).
4. **Deploy ke testnet**: dari `kit/`: `make deploy-aevum ACCOUNT=aevum-deployer`
   (MERCHANT default = deployer; atau `MERCHANT=0x... make deploy-aevum ACCOUNT=aevum-deployer`).
   Catat alamat Checkout + tx hash deploy. Ingat: transaksi legacy, gas ±<0,01 tQDAY.
5. **Uji alur asli di testnet**: buat invoice dari app, bayar dari wallet kedua (wallet
   payer juga perlu faucet: tUSD8 untuk membayar; untuk mode standar juga tQDAY untuk gas —
   mode gasless tidak butuh gas payer, tapi relayer butuh wallet sendiri berisi tQDAY).
   Simpan tx hash pembayaran sebagai bukti submission.
6. **Hosting demo**: deploy web app (mis. Vercel) dengan env:
   NEXT_PUBLIC_NETWORKS=aevum (HANYA aevum untuk publik), NEXT_PUBLIC_CHECKOUT_AEVUM=<alamat
   langkah 4>, NEXT_PUBLIC_DEPLOY_BLOCK_AEVUM=<blok deploy>, RELAYER_PRIVATE_KEY=<key wallet
   relayer test khusus, diisi di dashboard hosting — jangan di repo>. Catatan: registry
   invoice in-memory cocok untuk satu instance `next start`; di serverless perlu store
   bersama (Redis/DB) atau terima keterbatasan demo.
7. **Repo GitHub publik**: push repo (kit + kode invoice), lisensi MIT (pertahankan LICENSE
   kit + kredit), README lengkap: alamat kontrak + link explorer, commit yang di-deploy,
   tx hash bukti, cara jalan lokal & testnet. Pastikan tidak ada .env/key di history.
8. **Registrasi + submit di DoraHacks** (dorahacks.io/hackathon/qday) sebelum
   **11 Des 2026 08:00 UTC**: daftarkan semua anggota tim, isi link repo, demo, alamat
   kontrak, tx hash, deskripsi proyek (track: Invoice Payments).
9. Jika masuk top 5: presentasi live 3–5 menit 15 Des 06:00 UTC — minimal satu anggota tim
   hadir di video call.

## 6. Blocker / catatan

- Halaman DoraHacks tidak terambil langsung dari sesi ini (fetch gagal); verifikasi aturan
  bersandar pada dok kit resmi + halaman qday.io + mirror hackathonradar. Sebelum submit,
  cocokkan sekali lagi checklist di halaman DoraHacks asli (aturan DoraHacks menang atas
  dok kit bila berbeda).
- RPC Aevum dari VM ini butuh proxy egress (HTTPS_PROXY=http://198.19.0.1:3128) untuk
  forge/anvil; browser/curl langsung juga bisa. Di mesin pengguna, akses langsung normal.
- Verifikasi kontrak di explorer belum tersedia (keterbatasan platform, diakui dok kit).
- Tidak ada blocker untuk build lokal; semua langkah tersisa memang butuh wallet/akun
  pengguna (faucet, keystore, akun DoraHacks/GitHub/Vercel) sehingga berhenti di sini
  sesuai instruksi.

## Keputusan user 2026-12-07 07:44 WIB
- Hosting demo: **GitHub Pages** (bukan Vercel). Konsekuensi: static export — alur bayar Standar (approve+pay, full client-side) jalan; endpoint server /api/relay (gasless) dan /api/invoices tidak bisa jalan di Pages, jadi mode gasless di demo statis dinonaktifkan/dijelaskan di README, atau relay dihost terpisah bila sempat.
