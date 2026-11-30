## US-01 — Landing Page

**User Story:** Sebagai donatur, saya ingin melihat Landing Page yang berisi informasi SUARA dan daftar campaign, agar saya memahami SUARA dan bisa memilih campaign untuk didukung.

**Acceptance Criteria:**
1. Landing Page tampil saat aplikasi dibuka melalui mobile app, tanpa perlu login.
2. Menampilkan informasi SUARA (tagline "Bantu Usaha Bangkit, Lanjutkan Kebaikan" dan tujuan).
3. Menampilkan campaign terkini.
4. Menampilkan fitur utama (jelajahi campaign, donasi, impact tracker).
5. Tersedia tombol Login dan Register untuk tamu.
6. Klik campaign membuka Detail Campaign (US-05); klik "Lihat Semua" membuka Jelajahi Campaign (US-04).

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka aplikasi SUARA]
    B --> C[Tampil Landing Page]
    C --> D[Lihat info SUARA, campaign terkini, fitur utama]
    D --> E{Pilih aksi}
    E -->|Klik campaign| F[Detail Campaign]
    E -->|Lihat semua| G[Jelajahi Campaign]
    E -->|Login| H[Halaman Login]
    E -->|Register| I[Halaman Register]
```
