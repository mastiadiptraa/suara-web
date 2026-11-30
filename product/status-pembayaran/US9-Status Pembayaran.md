## US-08 — Status Pembayaran (Berhasil / Gagal)

**User Story:** Sebagai donatur, saya ingin mengetahui apakah pembayaran saya berhasil, agar saya tahu donasi saya sudah diterima atau perlu dicoba lagi.

**Acceptance Criteria:**
1. Sistem memeriksa status pembayaran secara otomatis dari penyedia pembayaran.
2. Pembayaran berhasil: lanjut ke Konfirmasi Donasi (US-09).
3. Pembayaran gagal atau kedaluwarsa: tampil pesan dan pilihan "Coba metode lain" (kembali ke US-07) atau "Batalkan".
4. Donasi gagal/kedaluwarsa tidak dihitung ke level dan progres campaign.
5. Status "menunggu pembayaran" ditampilkan jika belum ada konfirmasi dari penyedia.

```mermaid
flowchart TD
    A([Mulai]) --> B[Sistem cek status pembayaran]
    B --> C{Pembayaran berhasil?}
    C -->|Ya| D[Konfirmasi Donasi]
    C -->|Tidak| E[Pesan gagal / kedaluwarsa]
    E --> F{Pilihan donatur}
    F -->|Coba metode lain| G[Pilih Metode Pembayaran]
    F -->|Batalkan| H[Kembali ke Detail Campaign]
```
