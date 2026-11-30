## US-R03 — Logout Penerima Manfaat

**Pengguna:** Penerima manfaat (pemilik usaha)
**Kode:** pasangan dari Logout Donatur, untuk akun Penerima Manfaat · **Usulan kode: FR-04A**
**Prioritas:** MVP (pendukung)
**Permintaan dari:** Dosen
**Terhubung dengan:** Register Penerima Manfaat, KYC Penerima Manfaat, Upload Foto Perkembangan Usaha

**User Story:** Sebagai penerima manfaat, saya ingin keluar dari akun saya, agar data usaha, data KYC, dan akun saya aman saat perangkat dipakai orang lain.

**Dasar dari naskah:**
- Dokumen identitas dan data penerima bersifat sensitif; akses dibatasi dan setiap akses tercatat (Subbab 7.3.6).
- Penerima berliterasi digital terbatas, sehingga alurnya harus sederhana dan jelas.

**Acceptance Criteria:**

1. Tombol **Logout** tersedia di menu Akun pada Dashboard Penerima.
2. Sistem meminta **konfirmasi** sebelum logout.
3. Jika ada unggahan foto yang belum terkirim, tampil **peringatan** bahwa unggahan akan tersimpan sebagai draf, lalu penerima dapat melanjutkan atau membatalkan logout.
4. Jika penerima memilih **Batal**, ia tetap berada di Dashboard Penerima.
5. Jika penerima memilih **Ya**, sistem **menghapus sesi login**.
6. Setelah logout, penerima kembali ke **Landing Page dalam mode tamu**.
7. Setelah logout, Dashboard Penerima, halaman KYC, dan riwayat update **tidak dapat diakses** tanpa login ulang, termasuk lewat tombol Kembali atau tautan lama.
8. Draf unggahan yang belum terkirim **tetap tersimpan** dan tersedia kembali setelah penerima login.
9. Logout akun Penerima Manfaat **tidak memengaruhi** akun Donatur dan sebaliknya (kedua akun terpisah).
10. Logout dari satu perangkat tidak menghapus data campaign atau status KYC penerima.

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

**Pertanyaan terbuka (perlu konfirmasi dosen/tim):**
1. Apakah sesi penerima berakhir otomatis setelah tidak aktif beberapa waktu (auto-logout)?
2. Apakah logout dari semua perangkat sekaligus diperlukan?
3. Apakah relawan yang mendampingi memiliki logout terpisah (aplikasi relawan)?
