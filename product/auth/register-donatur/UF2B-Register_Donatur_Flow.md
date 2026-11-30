# UF-02B — Register Donatur Flow

**Sumber:** `UF-02B_Register_Donatur_Flow.png` · **Story terkait:** Register Donatur
**Aktor:** Calon donatur

## Ringkasan Alur
Halaman Daftar dibuka dari Landing Page atau tombol Donasi → isi nama, email/nomor ponsel, centang syarat dan ketentuan → validasi → cek sudah terdaftar → OTP → akun aktif dan otomatis login → lanjut ke Masukkan Nominal Donasi (jika dari tombol Donasi) atau Landing Page.

## Legenda Warna
Biru = proses · Kuning = keputusan · Merah = error/alternatif · Hijau = mulai

## Diagram

```mermaid
flowchart TD
    A([Mulai]) --> B[Halaman Daftar<br/>dari Landing Page atau tombol Donasi]
    B --> C[Isi nama dan email / nomor ponsel<br/>Centang syarat dan ketentuan]
    C --> D{Data valid dan<br/>ketentuan disetujui?}
    D -->|Tidak| E[Pesan error]
    E --> C
    D -->|Ya| F{Email / nomor<br/>sudah terdaftar?}
    F -->|Ya| G[Pesan: sudah terdaftar<br/>Tombol Masuk]
    G --> H[Ke halaman Login US-02B]
    F -->|Belum| I[Sistem kirim OTP]
    I --> J[Input OTP]
    J --> K{OTP benar?}
    K -->|Tidak| L[Input ulang / kirim ulang OTP]
    L --> J
    K -->|Ya| M[Akun dibuat dan aktif<br/>User otomatis login]
    M --> N{Berasal dari tombol Donasi?}
    N -->|Ya| O[Masukkan Nominal Donasi]
    N -->|Tidak| P[Landing Page]

    classDef proc fill:#E3F2FD,stroke:#1565C0,color:#0D2A5C;
    classDef dec fill:#FFF3C4,stroke:#C9A100,color:#5C4600;
    classDef alt fill:#FDE3E6,stroke:#D32F2F,color:#7A1020;
    classDef done fill:#DFF5E3,stroke:#2E7D32,color:#124D1E;
    class B,C,I,J,M,O,P,H proc;
    class D,F,K,N dec;
    class E,G,L alt;
    class A done;
```

## Keterangan Titik Keputusan
| Keputusan | Hasil |
|-----------|-------|
| Data valid dan ketentuan disetujui? | Tidak → pesan error · Ya → cek terdaftar |
| Email / nomor sudah terdaftar? | Ya → pesan + tombol Masuk (ke Login) · Belum → kirim OTP |
| OTP benar? | Tidak → input ulang / kirim ulang · Ya → akun aktif + otomatis login |
| Berasal dari tombol Donasi? | Ya → Masukkan Nominal Donasi · Tidak → Landing Page |
