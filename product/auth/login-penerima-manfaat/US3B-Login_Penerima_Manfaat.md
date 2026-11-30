## US-R01 — KYC Penerima Manfaat

**Pengguna:** Penerima manfaat (pemilik usaha) · **Pengelola verifikasi:** Admin SUARA
**Prioritas:** belum ditentukan (usulan: Must jika campaign diajukan lewat aplikasi, karena donatur hanya boleh melihat campaign dari penerima yang sudah terverifikasi)

**User Story:** Sebagai penerima manfaat, saya ingin memverifikasi identitas dan usaha saya (KYC), agar saya dapat mengajukan campaign dan dana donasi dapat disalurkan dengan aman kepada pihak yang tepat.

**Status KYC:**

| Status | Arti | Penerima dapat mengajukan campaign? |
|--------|------|-------------------------------------|
| Belum diajukan | Data KYC belum dikirim | Tidak |
| Menunggu verifikasi | Sudah dikirim, sedang diperiksa admin | Tidak |
| Perlu perbaikan | Ada data yang harus diperbaiki | Tidak |
| Terverifikasi | Lolos pemeriksaan admin | **Ya** |
| Ditolak | Tidak memenuhi syarat | Tidak |

**Acceptance Criteria:**

*Akses*
1. Penerima manfaat masuk ke akunnya lebih dahulu (memakai OTP seperti donatur).
2. Penerima yang belum terverifikasi diarahkan ke halaman KYC dan belum dapat mengajukan campaign.
3. Penerima yang sudah terverifikasi langsung masuk ke Dashboard Penerima; yang berstatus Menunggu Verifikasi melihat status pengajuannya.

*Data Diri*
4. Data wajib: nama lengkap sesuai KTP, NIK 16 digit, foto e-KTP, dan foto selfie sambil memegang KTP.
5. Sistem memvalidasi format NIK, kejelasan foto, dan memastikan NIK belum terdaftar pada akun lain.

*Data Usaha*
6. Data wajib: nama usaha, jenis usaha, alamat dan wilayah, deskripsi kondisi usaha, dan foto usaha.
7. Izin usaha (misalnya NIB) bersifat opsional.

*Data Rekening*
8. Data wajib: bank, nomor rekening, dan nama pemilik rekening.
9. Nama pemilik rekening harus sesuai dengan nama di KTP; jika tidak sesuai, pengajuan tidak dapat dikirim.

*Persetujuan*
10. Penerima wajib menyetujui syarat dan ketentuan serta kebijakan perlindungan data pribadi.
11. Penerima wajib menyetujui pengambilan dan penayangan foto dokumentasi usaha untuk laporan dampak (Impact Tracker).

*Pengajuan dan Validasi*
12. Jika ada data kosong atau tidak lolos validasi otomatis, tampil pesan error per kolom dan pengajuan tidak dapat dikirim.
13. Progres pengisian tersimpan sebagai draf, sehingga penerima dapat melanjutkan nanti.
14. Setelah dikirim, status berubah menjadi Menunggu Verifikasi dan penerima mendapat notifikasi bahwa pengajuan diterima.

*Verifikasi Admin*
15. Admin SUARA memeriksa dokumen dan data, lalu menetapkan hasil: Terverifikasi, Perlu Perbaikan, atau Ditolak.
16. Hasil Perlu Perbaikan dan Ditolak wajib disertai alasan yang jelas.
17. Penerima mendapat notifikasi untuk setiap hasil verifikasi.

*Pengajuan Ulang*
18. Pada status Perlu Perbaikan, penerima dapat memperbaiki data yang ditandai dan mengajukan ulang, selama batas pengajuan ulang belum tercapai (jumlah ditentukan tim).
19. Jika batas tercapai atau status Ditolak, penerima diarahkan untuk menghubungi admin SUARA.

*Keamanan dan Privasi*
20. Data KYC (KTP, selfie, rekening) disimpan terenkripsi dan hanya dapat diakses admin berwenang.
21. Data KYC tidak ditampilkan ke publik maupun ke donatur. Yang tampil hanya penanda "Terverifikasi" pada campaign (usulan).

```mermaid
flowchart TD
    A([Mulai]) --> B[Penerima manfaat masuk akun]
    B --> C{Status KYC}
    C -->|Terverifikasi| C1[Ke Dashboard Penerima<br/>dapat mengajukan campaign]
    C -->|Belum diajukan / Perlu perbaikan| D[Halaman KYC]
    C -->|Menunggu verifikasi| C2[Tampil status Menunggu Verifikasi]
    D --> E[Isi data diri<br/>Nama sesuai KTP, NIK, foto e-KTP, selfie dengan KTP]
    E --> F[Isi data usaha<br/>Nama usaha, jenis usaha, alamat dan wilayah,<br/>kondisi usaha, foto usaha, izin usaha jika ada]
    F --> G[Isi data rekening bank<br/>Nama pemilik harus sesuai KTP]
    G --> H[Setujui syarat dan ketentuan,<br/>perlindungan data pribadi,<br/>persetujuan dokumentasi foto dan laporan dampak]
    H --> I{Data lengkap dan<br/>lolos validasi otomatis?}
    I -->|Tidak| J[Pesan error per kolom<br/>Format NIK, foto kurang jelas, NIK ganda,<br/>nama rekening tidak sesuai]
    J --> E
    I -->|Ya| K[Kirim pengajuan KYC]
    K --> L[Status Menunggu Verifikasi<br/>Notifikasi pengajuan diterima]
    L --> M[Admin SUARA memeriksa dokumen dan data]
    M --> N{Hasil verifikasi}
    N -->|Terverifikasi| O[Status Terverifikasi<br/>Notifikasi berhasil]
    O --> C1
    N -->|Perlu perbaikan| P[Status Perlu Perbaikan<br/>Notifikasi + alasan per data]
    P --> Q{Batas pengajuan ulang<br/>belum tercapai?}
    Q -->|Ya| D
    Q -->|Tidak| R[Hubungi admin SUARA]
    N -->|Ditolak| S[Status Ditolak<br/>Notifikasi + alasan]
    S --> R
    C1 --> Z([Selesai])
    C2 --> Z
    R --> Z

    classDef proc fill:#E3F2FD,stroke:#1565C0,color:#0D2A5C;
    classDef dec fill:#FFF3C4,stroke:#C9A100,color:#5C4600;
    classDef spec fill:#EDE3FB,stroke:#7E57C2,color:#3B1F7A,stroke-dasharray:5 3;
    classDef alt fill:#FDE3E6,stroke:#D32F2F,color:#7A1020;
    classDef done fill:#DFF5E3,stroke:#2E7D32,color:#124D1E;
    class B,D,E,F,G,H,K,L,C2 proc;
    class M spec;
    class C,I,N,Q dec;
    class J,P,S,R alt;
    class A,Z,O,C1 done;
```

**Pertanyaan terbuka (perlu konfirmasi dosen/tim):**
1. Dokumen apa saja yang wajib (e-KTP saja, atau juga NPWP/izin usaha)?
2. Apakah perlu verifikasi tatap muka atau survei lapangan sebelum Terverifikasi?
3. Berapa lama waktu verifikasi yang dijanjikan ke penerima?
4. Berapa batas pengajuan ulang?
5. Apakah rekening boleh atas nama usaha/lembaga, atau harus atas nama pribadi sesuai KTP?
6. Apakah penerima di bawah umur atau berbentuk kelompok/koperasi perlu alur berbeda?
7. Apakah penanda "Terverifikasi" tampil di Detail Campaign untuk donatur?
