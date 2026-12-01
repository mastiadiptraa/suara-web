# UF-01 — Landing Page Flow

**Sumber:** `UF-01_Landing_Page_Flow.png` · **Story terkait:** US-01 Landing Page
**Aktor:** Donatur / tamu (tanpa login)

## Ringkasan Alur
Aplikasi dibuka → Landing Page tampil → pengguna melihat info SUARA, campaign terkini, dan fitur utama → memilih aksi: klik campaign, lihat semua, login, atau register.

## Diagram

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka aplikasi SUARA]
    B --> C[Tampil Landing Page]
    C --> D[Lihat info SUARA, campaign terkini, fitur utama]
    D --> E{Pilih aksi}
    E -->|Klik campaign| F[Detail Campaign]
    E -->|Lihat semua| G[Jelajahi Campaign]
    E -->|Login| H[Halaman Login]
    E -->|Register| I[Halaman Register]

    classDef base fill:#E3F2FD,stroke:#1565C0,color:#0D2A5C;
    class A,B,C,D,E,F,G,H,I base;
```

## Keterangan Titik Keputusan
| Pilihan | Tujuan |
|---------|--------|
| Klik campaign | Detail Campaign |
| Lihat semua | Jelajahi Campaign |
| Login | Halaman Login |
| Register | Halaman Register |
