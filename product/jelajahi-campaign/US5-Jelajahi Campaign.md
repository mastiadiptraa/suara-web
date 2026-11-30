## US-04 — Jelajahi Campaign

**User Story:** Sebagai donatur, saya ingin mencari dan memfilter campaign berdasarkan kategori, wilayah, atau jenis usaha, agar saya menemukan usaha yang ingin saya bantu.

**Acceptance Criteria:**
1. Menampilkan daftar campaign (nama usaha, foto, target, progres donasi).
2. Tersedia pencarian berdasarkan kata kunci.
3. Tersedia filter: kategori, wilayah, jenis usaha (bisa dikombinasikan).
4. Jika tidak ada hasil, tampil pesan "Campaign tidak ditemukan" dan opsi reset filter.
5. Dapat diakses tanpa login.
6. Klik campaign membuka Detail Campaign (US-05).

```mermaid
flowchart TD
    A([Mulai]) --> B[Halaman Jelajahi Campaign]
    B --> C[Cari / pilih filter kategori, wilayah, jenis usaha]
    C --> D{Ada hasil?}
    D -->|Tidak| E[Pesan kosong + reset filter]
    E --> C
    D -->|Ya| F[Tampil daftar campaign]
    F --> G[Klik campaign]
    G --> H[Detail Campaign]
```
