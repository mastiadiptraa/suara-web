# UF-09 — Status Pembayaran Flow

**Sumber:** `UF-09_Status_Pembayaran_Flow.png` · **Story terkait:** Status Pembayaran (Berhasil / Gagal)
**Aktor:** Donatur, sistem

## Ringkasan Alur
Sistem mengecek status pembayaran → berhasil: ke Konfirmasi Donasi; tidak berhasil: tampil pesan gagal / kedaluwarsa → donatur memilih "Coba metode lain" (ke Pilih Metode Pembayaran) atau "Batalkan" (kembali ke Detail Campaign).

## Diagram

```mermaid
flowchart TD
    A([Mulai]) --> B[Sistem cek status pembayaran]
    B --> C{Pembayaran berhasil?}
    C -->|Ya| D[Konfirmasi Donasi]
    C -->|Tidak| E[Pesan gagal / kedaluwarsa]
    E --> F{Pilihan donatur}
    F -->|Coba metode lain| G[Pilih Metode Pembayaran]
    F -->|Batalkan| H[Kembali ke Detail Campaign]

    classDef base fill:#E3F2FD,stroke:#1565C0,color:#0D2A5C;
    class A,B,C,D,E,F,G,H base;
```

## Keterangan Titik Keputusan
| Keputusan | Hasil |
|-----------|-------|
| Pembayaran berhasil? | Ya → Konfirmasi Donasi · Tidak → pesan gagal / kedaluwarsa |
| Pilihan donatur | Coba metode lain → Pilih Metode Pembayaran · Batalkan → Detail Campaign |
