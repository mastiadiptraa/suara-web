# UF-03A — Login Donatur Flow

**Sumber:** `UF-03A_Login_Donatur_Flow.png` · **Story terkait:** Login Donatur
**Aktor:** Donatur

## Ringkasan Alur
Halaman Masuk dibuka dari Landing Page atau tombol Donasi → input email/nomor ponsel → validasi format → cek terdaftar → kirim OTP → verifikasi OTP (ada batas percobaan) → sesi login dibuat → lanjut ke Masukkan Nominal Donasi (dari tombol Donasi) atau Landing Page.

## Legenda Warna
Biru = proses · Kuning = keputusan · Merah = error/alternatif · Hijau = mulai

## Diagram

```mermaid
flowchart TD
    A([Mulai]) --> B[Halaman Masuk<br/>dari Landing Page atau tombol Donasi]
    B --> C[Input email / nomor ponsel]
    C --> D{Format valid?}
    D -->|Tidak| E[Pesan error]
    E --> C
    D -->|Ya| F{Email / nomor<br/>sudah terdaftar?}
    F -->|Belum| G[Pesan: belum terdaftar<br/>Tombol Daftar]
    G --> H[Ke halaman Register US-02A]
    F -->|Ya| I[Sistem kirim OTP]
    I --> J[Input OTP]
    J --> K{OTP benar?}
    K -->|Tidak| L{Batas percobaan<br/>tercapai?}
    L -->|Belum| M[Input ulang / kirim ulang OTP]
    M --> J
    L -->|Ya| N[Tunggu beberapa waktu<br/>sebelum mencoba lagi]
    N --> C
    K -->|Ya| O[Sesi login dibuat]
    O --> P{Berasal dari tombol Donasi?}
    P -->|Ya| Q[Masukkan Nominal Donasi]
    P -->|Tidak| R[Landing Page]

    classDef proc fill:#E3F2FD,stroke:#1565C0,color:#0D2A5C;
    classDef dec fill:#FFF3C4,stroke:#C9A100,color:#5C4600;
    classDef alt fill:#FDE3E6,stroke:#D32F2F,color:#7A1020;
    classDef done fill:#DFF5E3,stroke:#2E7D32,color:#124D1E;
    class B,C,I,J,O,Q,R,H proc;
    class D,F,K,L,P dec;
    class E,G,M,N alt;
    class A done;
```

## Keterangan Titik Keputusan
| Keputusan | Hasil |
|-----------|-------|
| Format valid? | Tidak → pesan error · Ya → cek terdaftar |
| Email / nomor sudah terdaftar? | Belum → pesan + tombol Daftar (ke Register) · Ya → kirim OTP |
| OTP benar? | Ya → sesi login dibuat · Tidak → cek batas percobaan |
| Batas percobaan tercapai? | Belum → input ulang / kirim ulang · Ya → tunggu beberapa waktu, kembali ke input |
| Berasal dari tombol Donasi? | Ya → Masukkan Nominal Donasi · Tidak → Landing Page |
