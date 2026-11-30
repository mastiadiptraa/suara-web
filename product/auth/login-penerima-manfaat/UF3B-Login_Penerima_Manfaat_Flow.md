# UF-03B — Login Penerima Manfaat Flow (KYC)

**Sumber:** `UF-03B_Login_Penerima_Manfaat_Flow.png` · **Story terkait:** KYC Penerima Manfaat
**Aktor:** Penerima manfaat (pemilik usaha) · **Pengelola verifikasi:** Admin SUARA

> Catatan: nama file "Login Penerima Manfaat", tetapi diagram menggambarkan alur setelah masuk akun, yaitu pengecekan status KYC dan pengajuan KYC.

## Ringkasan Alur
Penerima masuk akun → status KYC menentukan arah: Terverifikasi → Dashboard Penerima; Belum diajukan / Perlu perbaikan → halaman KYC; Menunggu verifikasi → tampil status. Di halaman KYC penerima mengisi data diri, data usaha, data rekening, dan persetujuan → validasi otomatis → kirim pengajuan → admin memeriksa → hasil: Terverifikasi, Perlu perbaikan (dengan batas pengajuan ulang), atau Ditolak.

## Legenda Warna
Biru = proses · Kuning = keputusan · Ungu putus-putus = proses admin · Merah = error/alternatif · Hijau = hasil berhasil / mulai / selesai

## Diagram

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

## Keterangan Titik Keputusan
| Keputusan | Hasil |
|-----------|-------|
| Status KYC | Terverifikasi → Dashboard · Belum diajukan / Perlu perbaikan → halaman KYC · Menunggu verifikasi → tampil status |
| Data lengkap dan lolos validasi otomatis? | Tidak → error per kolom, kembali isi data diri · Ya → kirim pengajuan |
| Hasil verifikasi | Terverifikasi / Perlu perbaikan / Ditolak |
| Batas pengajuan ulang belum tercapai? | Ya → kembali ke halaman KYC · Tidak → hubungi admin SUARA |
