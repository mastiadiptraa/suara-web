# UF-07 — Nominal Donasi Flow

**Sumber:** `UF-07_Nominal_Donasi_Flow.png` · **Story terkait:** Masukkan Nominal Donasi
**Aktor:** Donatur (sudah login)

## Ringkasan Alur
Halaman Nominal Donasi → donatur mengisi/memilih nominal → mencentang persetujuan ketentuan → sistem memeriksa nominal valid dan ketentuan disetujui → tidak valid: pesan error dan isi ulang; valid: lanjut ke Pilih Metode Pembayaran.

## Diagram

```mermaid
flowchart TD
    A([Mulai]) --> B[Halaman Nominal Donasi]
    B --> C[Isi / pilih nominal]
    C --> D[Centang persetujuan ketentuan]
    D --> E{Nominal valid & ketentuan disetujui?}
    E -->|Tidak| F[Pesan error]
    F --> C
    E -->|Ya| G[Pilih Metode Pembayaran]

    classDef base fill:#E3F2FD,stroke:#1565C0,color:#0D2A5C;
    class A,B,C,D,E,F,G base;
```

## Keterangan Titik Keputusan
| Keputusan | Hasil |
|-----------|-------|
| Nominal valid & ketentuan disetujui? | Tidak → pesan error, kembali isi / pilih nominal · Ya → Pilih Metode Pembayaran |
