# UF-06 — Detail Campaign Flow

**Sumber:** `UF-06_Detail_Campaign_Flow.png` · **Story terkait:** Lihat Detail Campaign & Memutuskan Berdonasi
**Aktor:** Donatur / tamu

## Ringkasan Alur
Donatur melihat Detail Campaign → memutuskan ingin berdonasi atau tidak. Tidak: kembali ke Daftar Campaign. Ya: jika belum login diarahkan ke Login / Register, jika sudah login langsung ke Masukkan Nominal Donasi.

## Diagram

```mermaid
flowchart TD
    A([Mulai]) --> B[Detail Campaign]
    B --> C{Ingin berdonasi?}
    C -->|Tidak| D[Kembali ke Daftar Campaign]
    C -->|Ya| E{Sudah login?}
    E -->|Belum| F[Login / Register]
    E -->|Sudah| G[Masukkan Nominal Donasi]
    F --> G

    classDef base fill:#E3F2FD,stroke:#1565C0,color:#0D2A5C;
    class A,B,C,D,E,F,G base;
```

## Keterangan Titik Keputusan
| Keputusan | Hasil |
|-----------|-------|
| Ingin berdonasi? | Tidak → Daftar Campaign · Ya → cek login |
| Sudah login? | Belum → Login / Register, lalu Masukkan Nominal Donasi · Sudah → Masukkan Nominal Donasi |
