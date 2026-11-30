# UF-12 — Profil & Riwayat Flow

**Sumber:** `UF-12_Profil_Riwayat_Flow.png` · **Story terkait:** Lihat Profil & Riwayat Donasi
**Aktor:** Donatur (sudah login)

## Ringkasan Alur
Donatur membuka Profil → tampil level, badge, progres → tampil riwayat donasi → memilih aksi: klik riwayat (lihat tanda terima), Impact Tracker (lihat Impact Tracker), atau riwayat kosong (ajakan jelajahi campaign).

## Diagram

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka Profil]
    B --> C[Tampil level, badge, progres]
    C --> D[Tampil riwayat donasi]
    D --> E{Pilih aksi}
    E -->|Klik riwayat| F[Lihat tanda terima]
    E -->|Impact Tracker| G[Lihat Impact Tracker]
    E -->|Riwayat kosong| H[Ajakan jelajahi campaign]

    classDef base fill:#E3F2FD,stroke:#1565C0,color:#0D2A5C;
    class A,B,C,D,E,F,G,H base;
```

## Keterangan Titik Keputusan
| Pilihan aksi | Tujuan |
|--------------|--------|
| Klik riwayat | Lihat tanda terima |
| Impact Tracker | Lihat Impact Tracker |
| Riwayat kosong | Ajakan jelajahi campaign |
