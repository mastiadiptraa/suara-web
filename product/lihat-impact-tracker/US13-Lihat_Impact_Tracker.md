## US-12 — Lihat Impact Tracker

**User Story:** Sebagai donatur, saya ingin memantau perkembangan pemulihan usaha yang saya bantu, termasuk perkembangan dana dan foto-foto orang yang terbantu, agar saya tahu dampak nyata donasi saya.

**Acceptance Criteria:**

*Akses dan Ringkasan*
1. Impact Tracker hanya dapat diakses setelah login. Jika belum login, user diarahkan ke Register/Login lalu kembali ke Impact Tracker.
2. Menampilkan ringkasan: jumlah usaha yang dibantu dan jumlah usaha yang sudah pulih.

*Daftar Campaign yang Didukung*
3. Menampilkan daftar campaign yang didukung donatur (foto, nama usaha, dan bar progres dana).
4. Menampilkan status tracker terakhir tiap campaign.
5. Menampilkan tanggal donasi.
6. Klik campaign membuka Detail Tracker Campaign.

*Perkembangan Dana (Detail Tracker)*
7. Menampilkan target donasi, dana terkumpul, dan persentase tercapai dengan bar progres.
8. Menampilkan tahap dana: Terkumpul, Disalurkan, lalu Dipakai.
9. Menampilkan riwayat penyaluran dana: tanggal, nominal, dan keterangan.
10. Menampilkan rincian penggunaan dana per kategori (misalnya bahan baku, peralatan, sewa tempat) beserta nominal dan persentase, dengan bukti nota jika ada.
11. Menampilkan sisa dana.
12. Menampilkan nilai kontribusi pribadi, hanya terlihat oleh donatur yang bersangkutan.

*Galeri Dampak (Detail Tracker)*
13. Menampilkan foto kegiatan usaha dan foto orang yang terbantu, dengan keterangan dan tanggal.
14. Menampilkan foto sebelum dan sesudah jika tersedia.
15. Foto dapat diperbesar dan digeser.
16. Jika belum ada foto, tampil teks pengganti "Belum ada foto dari usaha".
17. Foto yang menampilkan orang hanya tampil jika penerima sudah memberi persetujuan; wajah anak di bawah umur tidak ditampilkan.

*Timeline dan Navigasi*
18. Menampilkan timeline status dan update terbaru dari usaha.
19. Tersedia tombol "Lihat Campaign" dan tombol kembali ke daftar.

*Keadaan Khusus*
20. Jika belum ada donasi, tampil keadaan kosong dengan ajakan berdonasi.
21. Jika data gagal dimuat, tampil pesan kesalahan dan tombol "Coba Lagi".
22. Jika dana belum disalurkan, tampil teks "Dana sedang dalam proses penyaluran".
23. Donasi yang di-refund tidak dihitung dalam kontribusi pribadi maupun jumlah usaha yang dibantu.
24. Setelah melihat tracker, flow donatur selesai (donatur berhasil berdonasi dan dapat memantau dampaknya).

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
