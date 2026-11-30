## US-10A — Mahkota pada Profil SUARA Legend

**Kode:** turunan FR-15 (Donor Level & Badge) dan FR-17 (Profil dan Riwayat Donasi) · **Usulan kode: FR-15A**
**Prioritas:** Post-MVP (mengikuti Donor Level & Badge)
**Permintaan dari:** Dosen
**Terhubung dengan:** Donor Level & Badge, Profil & Riwayat Donasi, apresiasi level SUARA Legend (sertifikat digital)

**User Story:** Sebagai donatur yang mencapai level SUARA Legend, saya ingin melihat mahkota di profil saya, agar pencapaian level tertinggi saya terlihat dan dihargai.

**Dasar dari naskah:**
- SUARA Legend adalah level tertinggi: total akumulasi donasi **≥ Rp10.000.000**, bermakna "Teladan kepedulian" (Tabel 7.2).
- Profil donatur menampilkan level, badge, dan bilah kemajuan (Subbab 7.3.2).
- Hanya **level** yang ditampilkan, bukan nominal, dan **tidak ada peringkat publik** antardonatur (BR-12).
- Level dan badge boleh dibagikan ke media sosial, tanpa nominal.

**Acceptance Criteria:**

*Kelayakan*
1. Mahkota **hanya** tampil pada donatur berlevel **SUARA Legend**, yaitu total akumulasi donasi ≥ Rp10.000.000 (donasi settled, bersih refund).
2. Level lain (First Voice, Kind Voice, Impact Voice, Change Maker, Impact Champion) tidak mendapat mahkota.
3. Mahkota muncul **otomatis** setelah level SUARA Legend tercapai, tanpa tindakan dari donatur.

*Tampilan di Profil*
4. Mahkota tampil di halaman Profil di dekat foto/nama donatur dan berdampingan dengan badge SUARA Legend.
5. Profil SUARA Legend menampilkan: mahkota, level SUARA Legend, badge, label "Level tertinggi", dan riwayat donasi.
6. Karena sudah level tertinggi, bilah kemajuan menuju level berikutnya **tidak ditampilkan**; diganti label "Level tertinggi".
7. Mahkota memiliki teks alternatif "Mahkota SUARA Legend" agar dapat dibaca pembaca layar.

*Pemberitahuan*
8. Saat pertama kali mencapai SUARA Legend, donatur menerima notifikasi apresiasi yang menyebut mahkota di profilnya, bersama sertifikat digital apresiasi (apresiasi level SUARA Legend).
9. Mahkota tetap tampil selama total akumulasi donasi tetap ≥ Rp10.000.000.

*Perubahan Level*
10. Jika refund membuat total akumulasi turun di bawah Rp10.000.000, level diperbarui, mahkota dihapus, dan donatur diberi tahu **[Usulan]**.

*Privasi dan Etika Gamifikasi*
11. Yang tampil hanya mahkota dan level; **nominal donasi dan peringkat antardonatur tidak ditampilkan**.
12. Donatur dapat membagikan level dan mahkota ke media sosial, **tanpa nominal**.
13. Mahkota **tidak dipromosikan** di halaman campaign maupun halaman pembayaran, dan tidak menjadi bujukan untuk menaikkan nominal donasi.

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

**Pertanyaan terbuka (perlu konfirmasi dosen/tim):**
1. Apakah mahkota hanya terlihat oleh donatur sendiri, atau juga di profil yang dapat dilihat donatur lain (jika ada profil publik)?
2. Apakah mahkota hilang saat level turun karena refund (usulan), atau dipertahankan?
3. Bagaimana desain mahkota (warna emas, bentuk, posisi di foto profil)? Perlu arahan tim desain.
4. Apakah perlu animasi atau efek khusus saat mahkota pertama kali muncul?
5. Apakah mahkota ikut tampil pada gambar yang dibagikan ke media sosial (usulan: ya, tanpa nominal)?
