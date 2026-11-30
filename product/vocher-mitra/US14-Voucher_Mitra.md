## US-13 — Voucher Mitra pada Level ≥ Change Maker

**Kode:** FR-37 · **Prioritas: W** (Won't have this time, dicatat di backlog, belum dikerjakan di rilis sekarang) · **Aturan bisnis:** BR-44
**Terhubung dengan:** US-10 Donor Level & Badge (voucher diberikan setelah level tercapai)

**User Story:** Sebagai donatur yang mencapai level Change Maker atau lebih tinggi, saya ingin menerima voucher dari mitra sebagai bentuk apresiasi, agar kontribusi saya terasa dihargai tanpa mengurangi dana yang sampai ke usaha.

**Voucher per Level (sesuai Tabel 7.2 Donor Level SUARA):**

| Level | Total Akumulasi Donasi | Voucher Mitra |
|-------|------------------------|---------------|
| First Voice | Rp1 – Rp100.000 | Tidak ada |
| Kind Voice | Rp100.001 – Rp350.000 | Tidak ada |
| Impact Voice | Rp350.001 – Rp1.000.000 | Tidak ada |
| **Change Maker** | Rp1.000.001 – Rp5.000.000 | Voucher potongan makan dan minum |
| **Impact Champion** | Rp5.000.001 – Rp9.999.999 | Voucher makan dan tiket kereta api |
| **SUARA Legend** | ≥ Rp10.000.000 | Voucher tiket kereta api, pesawat, dan makan |

**Acceptance Criteria:**

*Kelayakan*
1. Voucher hanya diberikan kepada donatur yang mencapai level Change Maker, Impact Champion, atau SUARA Legend. Level di bawah itu tidak mendapat voucher.
2. Jenis voucher mengikuti level yang dicapai, sesuai tabel di atas.
3. Level dihitung dari total donasi settled bersih refund (aturan US-10).

*Syarat Wajib (BR-44)*
4. Voucher **dibiayai penuh oleh mitra**.
5. Voucher **tidak diambil dari dana donasi** dan **tidak dari alokasi 5%** (BR-44). Dana donasi tetap sepenuhnya untuk campaign.
6. Nilai voucher **kecil dan seragam per level**: semua donatur di level yang sama menerima voucher bernilai sama, tidak bergantung pada nominal donasi.

*Pemberitahuan*
7. Donatur **diberitahu setelah level tercapai**, bukan sebelum atau saat berdonasi.
8. Voucher **tidak tampil di halaman campaign maupun halaman pembayaran** (termasuk halaman nominal dan metode pembayaran), supaya tidak menjadi pemicu donasi.
9. Voucher hanya muncul lewat notifikasi dan halaman Profil donatur, dan hanya terlihat oleh donatur yang bersangkutan.

*Hak Donatur*
10. Donatur **dapat menolak** voucher. Jika ditolak, status voucher menjadi Ditolak; level, badge, dan apresiasi lain tidak berubah.
11. Donatur yang tidak merespons tidak dikenai konsekuensi; tawaran tetap tersedia sampai masa berlaku berakhir.

*Penggunaan Voucher*
12. Voucher yang diterima masuk ke bagian "Voucher Saya" di Profil, berisi nama mitra, jenis voucher, kode, masa berlaku, dan syarat penggunaan.
13. Status voucher: Tersedia, Dipakai, Kedaluwarsa, atau Ditolak.
14. Voucher yang melewati masa berlaku otomatis berstatus Kedaluwarsa.

*Keadaan Khusus*
15. Jika voucher mitra tidak tersedia (stok habis atau kerja sama belum aktif), donatur tidak mendapat voucher; level dan badge tetap diberikan.
16. Pemberian voucher tidak mengubah perhitungan level, badge, maupun progres campaign.

```mermaid
flowchart TD
    A([Mulai<br/>Donatur mencapai level baru - US-10]) --> B{Level >= Change Maker?}
    B -->|Tidak| Z1([Selesai<br/>Tidak ada voucher])
    B -->|Ya| C[Sistem tentukan voucher sesuai level<br/>Nilai kecil dan seragam per level]
    C --> D{Voucher mitra tersedia?}
    D -->|Tidak| Z2([Selesai<br/>Tidak ada voucher, level dan badge tetap])
    D -->|Ya| E[Kirim notifikasi voucher<br/>SETELAH level tercapai]
    E --> F[Donatur buka tawaran voucher<br/>dari notifikasi atau Profil]
    F --> G{Terima voucher?}
    G -->|Tolak| H[Voucher berstatus Ditolak<br/>Level, badge, dan apresiasi lain tidak berubah]
    H --> Z3([Selesai])
    G -->|Terima| I[Voucher masuk Voucher Saya di Profil<br/>Kode, masa berlaku, syarat mitra]
    I --> J{Dipakai sebelum masa berlaku?}
    J -->|Ya| K[Donatur pakai di mitra<br/>Status Dipakai]
    J -->|Tidak| L[Status Kedaluwarsa]
    K --> Z4([Selesai])
    L --> Z4

    classDef proc fill:#E3F2FD,stroke:#1565C0,color:#0D2A5C;
    classDef dec fill:#FFF3C4,stroke:#C9A100,color:#5C4600;
    classDef spec fill:#EDE3FB,stroke:#7E57C2,color:#3B1F7A,stroke-dasharray:5 3;
    classDef alt fill:#FDE3E6,stroke:#D32F2F,color:#7A1020;
    classDef done fill:#DFF5E3,stroke:#2E7D32,color:#124D1E;
    class C,E,F spec;
    class I,K,L proc;
    class B,D,G,J dec;
    class H alt;
    class A,Z1,Z2,Z3,Z4 done;
```

**Pertanyaan terbuka (perlu konfirmasi dosen/tim):**
1. Jika donatur naik beberapa level sekaligus (misalnya dari Kind Voice langsung ke Impact Champion), apakah voucher level yang dilewati ikut diberikan, atau hanya level yang dicapai?
2. Jika level turun karena refund, apakah voucher yang belum dipakai tetap berlaku?
3. Berapa lama masa berlaku voucher, dan siapa mitra yang akan dilibatkan?
4. Apakah voucher diberikan sekali per level, atau berulang (misalnya tiap donasi baru di level yang sama)?
5. Berapa nilai voucher per level? (Ditentukan mitra, tapi perlu disepakati agar seragam.)
