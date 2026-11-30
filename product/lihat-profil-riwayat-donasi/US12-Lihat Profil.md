## US-11 — Lihat Profil & Riwayat Donasi

**User Story:** Sebagai donatur, saya ingin melihat level, badge, dan riwayat donasi saya, agar saya bisa memantau dampak donasi pribadi saya.

**Acceptance Criteria:**
1. Menampilkan nama, level, badge, dan progres menuju level berikutnya.
2. Menampilkan riwayat donasi (campaign, nominal, tanggal, status).
3. Klik item riwayat membuka tanda terima.
4. Menampilkan ringkasan dampak donasi pribadi dan tautan ke Impact Tracker (US-12).
5. Halaman hanya dapat diakses setelah login.
6. Jika belum ada donasi, tampil keadaan kosong dengan ajakan menjelajahi campaign.

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka Profil]
    B --> C[Tampil level, badge, progres]
    C --> D[Tampil riwayat donasi]
    D --> E{Pilih aksi}
    E -->|Klik riwayat| F[Lihat tanda terima]
    E -->|Impact Tracker| G[Lihat Impact Tracker]
    E -->|Riwayat kosong| H[Ajakan jelajahi campaign]
```
