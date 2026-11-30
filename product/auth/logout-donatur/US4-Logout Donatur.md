## US-03 — Logout Donatur

**User Story:** Sebagai donatur, saya ingin keluar dari akun, agar akun saya aman saat perangkat dipakai orang lain.

**Acceptance Criteria:**
1. Tombol Logout ada di menu profil.
2. Sistem meminta konfirmasi sebelum logout.
3. Setelah logout, sesi dihapus dan user kembali ke Landing Page (mode tamu).
4. Halaman profil, riwayat, dan impact tracker tidak bisa diakses tanpa login ulang.

```mermaid
flowchart TD
    A([Mulai]) --> B[Menu Profil]
    B --> C[Klik Logout]
    C --> D{Konfirmasi?}
    D -->|Batal| E[Tetap di Profil]
    D -->|Ya| F[Hapus sesi]
    F --> G[Landing Page mode tamu]
```
