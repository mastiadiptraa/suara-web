# UF-13 — Lihat Impact Tracker

**Sumber:** `UF-13_Lihat_Impact_Tracker.png` · **Story terkait:** Lihat Impact Tracker
**Aktor:** Donatur (sudah login)

## Ringkasan Alur
Donatur membuka Impact Tracker (wajib login) → jika belum ada donasi settled, tampil keadaan kosong + ajakan berdonasi → jika ada, data dimuat (gagal → pesan + Coba Lagi) → tampil ringkasan dan daftar campaign yang didukung → klik campaign membuka Detail Tracker: perkembangan dana, tahap dana, riwayat penyaluran, rincian penggunaan, sisa dana, kontribusi pribadi, galeri dampak, timeline → pilih aksi: Kembali, Lihat campaign, atau Selesai.

## Legenda Warna
Biru = proses · Kuning = keputusan · Hijau = perkembangan dana / selesai · Ungu putus-putus = galeri dampak (foto) · Merah = keadaan kosong / error / alternatif

## Diagram

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka Impact Tracker]
    B --> C{Sudah login?}
    C -->|Belum| C1[Register / Login] --> B
    C -->|Sudah| D{Sudah ada donasi settled?}
    D -->|Tidak| E[Keadaan kosong + ajakan berdonasi]
    E --> Z([Selesai])
    D -->|Ya| F{Data berhasil dimuat?}
    F -->|Tidak| F1[Pesan gagal + Coba Lagi] --> F
    F -->|Ya| G[Tampil ringkasan: jumlah usaha dibantu dan usaha pulih]
    G --> H[Tampil daftar campaign didukung<br/>foto, nama usaha, tanggal donasi,<br/>status tracker terakhir, bar progres dana]
    H --> I{Klik campaign?}
    I -->|Tidak| Z2([Selesai<br/>Donatur berhasil berdonasi dan memantau dampak])
    I -->|Ya| J[Detail Tracker Campaign]
    J --> K[Perkembangan Dana<br/>target, terkumpul, persentase, bar progres]
    K --> L[Tahap dana<br/>Terkumpul > Disalurkan > Dipakai]
    L --> M{Dana sudah disalurkan?}
    M -->|Belum| M1[Teks: Dana sedang dalam proses penyaluran]
    M -->|Ya| N[Riwayat penyaluran<br/>tanggal, nominal, keterangan]
    N --> O[Rincian penggunaan per kategori<br/>bahan baku, peralatan, sewa tempat<br/>+ bukti nota jika ada]
    O --> P[Sisa dana]
    M1 --> Q
    P --> Q[Kontribusi pribadi<br/>hanya terlihat oleh donatur]
    Q --> R{Ada foto dampak?}
    R -->|Tidak| R1[Teks pengganti: Belum ada foto dari usaha]
    R -->|Ya| S[Galeri Dampak<br/>foto usaha dan orang terbantu,<br/>keterangan dan tanggal]
    S --> T[Foto sebelum dan sesudah]
    T --> U[Perbesar dan geser foto]
    R1 --> V
    U --> V[Timeline status dan update terbaru]
    V --> W{Pilih aksi}
    W -->|Kembali| H
    W -->|Lihat campaign| X[Detail Campaign]
    W -->|Selesai| Z2

    classDef proc fill:#E3F2FD,stroke:#1565C0,color:#0D2A5C;
    classDef dec fill:#FFF3C4,stroke:#C9A100,color:#5C4600;
    classDef money fill:#DFF5E3,stroke:#2E7D32,color:#124D1E;
    classDef photo fill:#EDE3FB,stroke:#7E57C2,color:#3B1F7A,stroke-dasharray:5 3;
    classDef alt fill:#FDE3E6,stroke:#D32F2F,color:#7A1020;
    classDef done fill:#DFF5E3,stroke:#2E7D32,color:#124D1E;
    class B,C1,G,H,J,V,X proc;
    class C,D,F,I,M,R,W dec;
    class K,L,N,O,P,Q money;
    class S,T,U photo;
    class E,F1,M1,R1 alt;
    class A,Z,Z2 done;
```

## Keterangan Titik Keputusan
| Keputusan | Hasil |
|-----------|-------|
| Sudah login? | Belum → Register / Login, lalu kembali ke Impact Tracker |
| Sudah ada donasi settled? | Tidak → keadaan kosong + ajakan berdonasi · Ya → muat data |
| Data berhasil dimuat? | Tidak → pesan gagal + Coba Lagi · Ya → ringkasan dan daftar |
| Klik campaign? | Tidak → selesai · Ya → Detail Tracker |
| Dana sudah disalurkan? | Belum → teks "Dana sedang dalam proses penyaluran" · Ya → riwayat penyaluran, rincian penggunaan, sisa dana |
| Ada foto dampak? | Tidak → teks "Belum ada foto dari usaha" · Ya → galeri, foto sebelum/sesudah, perbesar dan geser |
| Pilih aksi | Kembali → daftar campaign · Lihat campaign → Detail Campaign · Selesai → akhir |
