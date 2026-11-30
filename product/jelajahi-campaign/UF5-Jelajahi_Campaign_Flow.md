# UF-05 — Jelajahi Campaign Flow

**Sumber:** `UF-05_Jelajahi_Campaign_Flow.png` · **Story terkait:** Jelajahi Campaign
**Aktor:** Donatur / tamu (tanpa login)

## Ringkasan Alur
Halaman Jelajahi Campaign dibuka → pengguna mencari atau memilih filter (kategori, wilayah, jenis usaha) → jika tidak ada hasil, tampil pesan kosong + reset filter; jika ada, tampil daftar campaign → klik campaign → Detail Campaign.

## Diagram

```mermaid
flowchart TD
    A([Mulai]) --> B[Halaman Jelajahi Campaign]
    B --> C[Cari / pilih filter kategori, wilayah, jenis usaha]
    C --> D{Ada hasil?}
    D -->|Tidak| E[Pesan kosong + reset filter]
    E --> C
    D -->|Ya| F[Tampil daftar campaign]
    F --> G[Klik campaign]
    G --> H[Detail Campaign]

    classDef base fill:#E3F2FD,stroke:#1565C0,color:#0D2A5C;
    class A,B,C,D,E,F,G,H base;
```

## Keterangan Titik Keputusan
| Keputusan | Hasil |
|-----------|-------|
| Ada hasil? | Tidak → pesan kosong + reset filter, kembali cari/filter · Ya → tampil daftar campaign |
