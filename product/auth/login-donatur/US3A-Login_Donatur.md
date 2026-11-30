## US-02B — Login Donatur

**User Story:** Sebagai donatur, saya ingin masuk menggunakan email atau nomor ponsel, agar donasi, level, dan pembaruan dampak saya tercatat.

**Acceptance Criteria:**
1. Halaman Masuk dapat dibuka dari Landing Page dan dari tombol Donasi (bagi user yang belum login).
2. User login menggunakan email atau nomor ponsel yang sudah terdaftar.
3. Jika format email/nomor ponsel tidak valid: tampil pesan error.
4. Jika email/nomor ponsel belum terdaftar: tampil pesan "belum terdaftar" dan tombol Daftar (ke US-02A Register).
5. Jika sudah terdaftar: sistem mengirim OTP ke email/nomor ponsel tersebut.
6. OTP benar: sesi login dibuat.
7. OTP salah atau kedaluwarsa: user dapat input ulang atau kirim ulang OTP.
8. Jika OTP salah berulang hingga batas percobaan (jumlah ditentukan tim), user harus menunggu beberapa waktu sebelum mencoba lagi.
9. Jika dimulai dari tombol Donasi, setelah login user lanjut ke Masukkan Nominal Donasi (langkah 6 ke 7 di flow SUARA).
10. Jika dimulai dari Landing Page, setelah login user masuk ke Landing Page.
11. Tersedia tautan "Belum punya akun? Daftar" (ke US-02A).
12. Sesi login tetap aktif sampai user melakukan Logout (US-03).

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
