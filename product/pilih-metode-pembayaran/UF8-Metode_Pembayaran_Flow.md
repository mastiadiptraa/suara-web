# UF-08 — Metode Pembayaran Flow

**Sumber:** `UF-08_Metode_Pembayaran_Flow.png` · **Story terkait:** Pilih Metode Pembayaran
**Aktor:** Donatur

## Ringkasan Alur
Ringkasan donasi tampil → donatur memilih QRIS / e-wallet / virtual account → tampil instruksi pembayaran + batas waktu → donatur dapat mengganti metode (garis putus-putus kembali ke pilihan metode) → donatur melakukan pembayaran → Cek Status Pembayaran.

## Diagram

```mermaid
flowchart TD
    A([Mulai]) --> B[Ringkasan donasi]
    B --> C[Pilih QRIS / e-wallet / virtual account]
    C --> D[Tampil instruksi + batas waktu]
    D --> E[Donatur melakukan pembayaran]
    E --> F[Cek Status Pembayaran]
    D -.->|Ganti metode| C

    classDef base fill:#E3F2FD,stroke:#1565C0,color:#0D2A5C;
    class A,B,C,D,E,F base;
```

## Keterangan
| Elemen | Arti |
|--------|------|
| Garis putus-putus "Ganti metode" | Donatur boleh kembali memilih metode sebelum membayar |
| Cek Status Pembayaran | Lanjut ke flow Status Pembayaran |
