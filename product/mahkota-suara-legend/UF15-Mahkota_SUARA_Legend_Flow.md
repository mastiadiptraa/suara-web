# UF-15 — Mahkota SUARA Legend Flow

**Sumber:** `UF-15_Mahkota_SUARA_Legend_Flow.png` · **Story terkait:** Mahkota pada Profil SUARA Legend (Post-MVP)
**Aktor:** Donatur, sistem

## Ringkasan Alur
Donasi settled atau refund memperbarui total akumulasi → jika total ≥ Rp10.000.000: pertama kali → level SUARA Legend dan mahkota aktif + notifikasi apresiasi + sertifikat digital; bukan pertama kali → mahkota tetap tampil. Jika total < Rp10.000.000: sebelumnya Legend → level turun, mahkota dihapus, donatur diberi tahu; bukan → profil tanpa mahkota. Donatur membuka Profil: Legend → tampil mahkota, level, badge, label "Level tertinggi", riwayat donasi tanpa nominal dan peringkat, lalu dapat membagikan level + mahkota tanpa nominal.

## Legenda Warna
Biru = proses · Kuning = keputusan · Ungu putus-putus = aktivasi Legend · Emas tebal = profil dengan mahkota · Merah = level turun · Hijau = mulai / selesai

## Diagram

```mermaid
flowchart TD
    A([Mulai]) --> B[Donasi settled atau refund<br/>memperbarui total akumulasi donasi]
    B --> C{Total akumulasi<br/>>= Rp10.000.000?}
    C -->|Tidak| D{Sebelumnya level<br/>SUARA Legend?}
    D -->|Ya| E[Level turun, mahkota dihapus<br/>Donatur diberi tahu]
    D -->|Tidak| F[Profil tanpa mahkota<br/>sesuai level saat ini]
    C -->|Ya| G{Pertama kali<br/>mencapai SUARA Legend?}
    G -->|Ya| H[Level SUARA Legend aktif<br/>Mahkota aktif<br/>Notifikasi apresiasi + sertifikat digital]
    G -->|Tidak| I[Mahkota tetap tampil]
    H --> J[Donatur membuka Profil]
    I --> J
    E --> J
    F --> J
    J --> K{Level SUARA Legend?}
    K -->|Tidak| L[Profil: level, badge, bilah kemajuan,<br/>riwayat donasi]
    K -->|Ya| M[Profil: MAHKOTA, level SUARA Legend,<br/>badge, label Level tertinggi, riwayat donasi<br/>Tanpa nominal dan peringkat]
    M --> N{Bagikan level?}
    N -->|Ya| O[Bagikan ke media sosial<br/>level + mahkota tanpa nominal]
    N -->|Tidak| Z([Selesai])
    O --> Z
    L --> Z

    classDef proc fill:#E3F2FD,stroke:#1565C0,color:#0D2A5C;
    classDef dec fill:#FFF3C4,stroke:#C9A100,color:#5C4600;
    classDef spec fill:#EDE3FB,stroke:#7E57C2,color:#3B1F7A,stroke-dasharray:5 3;
    classDef alt fill:#FDE3E6,stroke:#D32F2F,color:#7A1020;
    classDef gold fill:#FFE9A8,stroke:#B8860B,color:#5C4600,stroke-width:3px;
    classDef done fill:#DFF5E3,stroke:#2E7D32,color:#124D1E;
    class B,F,J,L,I,O proc;
    class C,D,G,K,N dec;
    class H spec;
    class M gold;
    class E alt;
    class A,Z done;
```

## Keterangan Titik Keputusan
| Keputusan | Hasil |
|-----------|-------|
| Total akumulasi >= Rp10.000.000? | Ya → cek pertama kali · Tidak → cek level sebelumnya |
| Pertama kali mencapai SUARA Legend? | Ya → aktifkan level + mahkota + notifikasi + sertifikat · Tidak → mahkota tetap |
| Sebelumnya level SUARA Legend? | Ya → level turun, mahkota dihapus, donatur diberi tahu · Tidak → profil tanpa mahkota |
| Level SUARA Legend? | Ya → profil dengan mahkota · Tidak → profil biasa dengan bilah kemajuan |
| Bagikan level? | Ya → bagikan tanpa nominal · Tidak → selesai |
