# UF-02A — Register Penerima Manfaat Flow

**Sumber:** `UF-02A_Register_Penerima_Manfaat_Flow.png` · **Story terkait:** Register Penerima Manfaat
**Aktor:** Calon penerima manfaat (pemilik usaha)

## Ringkasan Alur
Penerima membuka halaman Daftar → mengisi nama lengkap, nomor ponsel aktif, dan email (jika ada) → mencentang syarat, ketentuan, dan kebijakan privasi → validasi data → cek nomor/email terdaftar → OTP → akun dibuat dengan status KYC "Belum diajukan" → diarahkan ke halaman KYC.

## Legenda Warna
Biru = proses · Kuning = keputusan · Merah = error/alternatif · Hijau = mulai/selesai

## Diagram

```mermaid
flowchart TD
    A([Mulai]) --> B[Halaman Daftar sebagai Penerima Manfaat<br/>dari Landing Page atau halaman Masuk]
    B --> C[Isi nama lengkap, nomor ponsel aktif,<br/>dan email jika ada]
    C --> D[Centang syarat dan ketentuan<br/>dan kebijakan privasi]
    D --> E{Data valid dan<br/>ketentuan disetujui?}
    E -->|Tidak| F[Pesan error per kolom]
    F --> C
    E -->|Ya| G{Nomor / email<br/>sudah terdaftar?}
    G -->|Ya| H[Pesan: sudah terdaftar<br/>Tombol Masuk]
    H --> I[Ke halaman Login]
    G -->|Belum| J[Sistem kirim OTP]
    J --> K[Input OTP]
    K --> L{OTP benar?}
    L -->|Tidak| M[Input ulang / kirim ulang OTP]
    M --> K
    L -->|Ya| N[Akun Penerima Manfaat dibuat dan aktif<br/>Status KYC: Belum diajukan]
    N --> O[Pesan: lengkapi KYC<br/>untuk dapat mengajukan campaign]
    O --> P[Ke halaman KYC<br/>Penerima Manfaat US-03B]
    P --> Z([Selesai])
    I --> Z

    classDef proc fill:#E3F2FD,stroke:#1565C0,color:#0D2A5C;
    classDef dec fill:#FFF3C4,stroke:#C9A100,color:#5C4600;
    classDef alt fill:#FDE3E6,stroke:#D32F2F,color:#7A1020;
    classDef done fill:#DFF5E3,stroke:#2E7D32,color:#124D1E;
    class B,C,D,J,K,N,O,P,I proc;
    class E,G,L dec;
    class F,H,M alt;
    class A,Z done;
```

## Keterangan Titik Keputusan
| Keputusan | Hasil |
|-----------|-------|
| Data valid dan ketentuan disetujui? | Tidak → pesan error per kolom, isi ulang · Ya → cek terdaftar |
| Nomor / email sudah terdaftar? | Ya → pesan "sudah terdaftar" + tombol Masuk · Belum → kirim OTP |
| OTP benar? | Tidak → input ulang / kirim ulang · Ya → akun aktif, status KYC Belum diajukan |
