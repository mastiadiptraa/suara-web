## US-02A — Register Donatur

**User Story:** Sebagai calon donatur, saya ingin mendaftar menggunakan email atau nomor ponsel, agar donasi, level, dan pembaruan dampak saya tercatat.

**Acceptance Criteria:**
1. Halaman Daftar dapat dibuka dari Landing Page dan dari tombol Donasi (bagi user yang belum punya akun).
2. User mendaftar menggunakan email atau nomor ponsel.
3. Data wajib: nama dan email/nomor ponsel, serta persetujuan syarat dan ketentuan (checkbox).
4. Jika data kosong, format email/nomor ponsel tidak valid, atau ketentuan belum disetujui: tampil pesan error.
5. Jika email/nomor ponsel sudah terdaftar: tampil pesan "sudah terdaftar" dan tombol Masuk (ke US-02B Login).
6. Jika belum terdaftar: sistem mengirim OTP ke email/nomor ponsel tersebut.
7. OTP benar: akun dibuat dan aktif, user otomatis login.
8. OTP salah atau kedaluwarsa: user dapat input ulang atau kirim ulang OTP.
9. Jika dimulai dari tombol Donasi, setelah akun aktif user lanjut ke Masukkan Nominal Donasi (langkah 6 ke 7 di flow SUARA).
10. Jika dimulai dari Landing Page, setelah akun aktif user masuk ke Landing Page.
11. Tersedia tautan "Sudah punya akun? Masuk" (ke US-02B).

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
