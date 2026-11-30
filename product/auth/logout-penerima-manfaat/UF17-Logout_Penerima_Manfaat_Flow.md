# UF-17 — Logout Penerima Manfaat Flow

**Sumber:** `UF-17_Logout_Penerima_Manfaat_Flow.png` · **Story terkait:** Logout Penerima Manfaat
**Aktor:** Penerima manfaat (pemilik usaha)

## Ringkasan Alur
Penerima membuka menu Akun → klik Logout → jika ada unggahan foto belum terkirim, tampil peringatan bahwa unggahan disimpan sebagai draf → konfirmasi logout: Batal → tetap di Dashboard Penerima; Ya → sistem menghapus sesi login → kembali ke Landing Page mode tamu → Dashboard Penerima, KYC, dan update tidak dapat diakses tanpa login.

## Legenda Warna
Biru = proses · Kuning = keputusan · Merah = peringatan · Hijau = mulai / selesai

## Diagram

```mermaid
flowchart TD
    A([Mulai]) --> B[Penerima membuka menu Akun]
    B --> C[Klik Logout]
    C --> D{Ada unggahan foto<br/>yang belum terkirim?}
    D -->|Ya| E[Peringatan: unggahan disimpan sebagai draf]
    E --> F{Konfirmasi logout?}
    D -->|Tidak| F
    F -->|Batal| G[Tetap di Dashboard Penerima]
    F -->|Ya| H[Sistem hapus sesi login]
    H --> I[Kembali ke Landing Page mode tamu]
    I --> J[Dashboard Penerima, KYC, dan update<br/>tidak dapat diakses tanpa login]
    G --> Z([Selesai])
    J --> Z

    classDef proc fill:#E3F2FD,stroke:#1565C0,color:#0D2A5C;
    classDef dec fill:#FFF3C4,stroke:#C9A100,color:#5C4600;
    classDef alt fill:#FDE3E6,stroke:#D32F2F,color:#7A1020;
    classDef done fill:#DFF5E3,stroke:#2E7D32,color:#124D1E;
    class B,C,G,H,I,J proc;
    class D,F dec;
    class E alt;
    class A,Z done;
```

## Keterangan Titik Keputusan
| Keputusan | Hasil |
|-----------|-------|
| Ada unggahan foto yang belum terkirim? | Ya → peringatan "disimpan sebagai draf", lanjut konfirmasi · Tidak → langsung konfirmasi |
| Konfirmasi logout? | Batal → tetap di Dashboard Penerima · Ya → hapus sesi, Landing Page mode tamu |
