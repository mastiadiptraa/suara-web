## US-05 — Lihat Detail Campaign & Memutuskan Berdonasi

**User Story:** Sebagai donatur, saya ingin melihat profil penerima, kondisi usaha, kebutuhan, target, dan progres donasi, agar saya yakin sebelum memutuskan berdonasi.

**Acceptance Criteria:**
1. Menampilkan profil penerima, kondisi usaha, kebutuhan, target donasi, dan progres donasi.
2. Tersedia tombol "Donasi Sekarang" (keputusan 5: Ingin Berdonasi?).
3. Jika user memilih tidak berdonasi, ia kembali ke Daftar Campaign (US-04).
4. Jika user memilih berdonasi dan belum login, user diarahkan ke Login/Register (US-02).
5. Jika user memilih berdonasi dan sudah login, user langsung ke Masukkan Nominal Donasi (US-06).
6. Campaign yang sudah mencapai target atau berakhir menampilkan status tersebut dan tombol donasi dinonaktifkan.

```mermaid
flowchart TD
    A([Mulai]) --> B[Detail Campaign]
    B --> C{Ingin berdonasi?}
    C -->|Tidak| D[Kembali ke Daftar Campaign]
    C -->|Ya| E{Sudah login?}
    E -->|Belum| F[Login / Register]
    E -->|Sudah| G[Masukkan Nominal Donasi]
    F --> G
```
