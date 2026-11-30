## US-07 — Pilih Metode Pembayaran

**User Story:** Sebagai donatur, saya ingin memilih metode pembayaran (QRIS, e-wallet, atau virtual account), agar saya dapat membayar dengan cara yang paling mudah.

**Acceptance Criteria:**
1. Menampilkan ringkasan donasi (campaign, nominal).
2. Menampilkan pilihan metode: QRIS, e-wallet, virtual account.
3. Setelah memilih, sistem menampilkan instruksi pembayaran (kode QR / tautan e-wallet / nomor VA).
4. Instruksi memiliki batas waktu pembayaran.
5. User dapat mengganti metode sebelum membayar.

```mermaid
flowchart TD
    A([Mulai]) --> B[Ringkasan donasi]
    B --> C[Pilih QRIS / e-wallet / virtual account]
    C --> D[Tampil instruksi + batas waktu]
    D --> E[Donatur melakukan pembayaran]
    E --> F[Cek Status Pembayaran]
    D -.->|Ganti metode| C
```
