## US-09 — Konfirmasi Donasi

**User Story:** Sebagai donatur, saya ingin menerima konfirmasi dan tanda terima, agar ada bukti donasi saya tercatat.

**Acceptance Criteria:**
1. Sistem mencatat transaksi (ID transaksi, campaign, nominal, metode, waktu).
2. Menampilkan halaman konfirmasi berisi tanda terima.
3. Tanda terima dapat dilihat kembali di Riwayat Donasi (US-11).
4. Progres campaign diperbarui sesuai nominal donasi.
5. Setelah konfirmasi, sistem memicu pembaruan Donor Level & Badge (US-10).

```mermaid
flowchart TD
    A([Mulai]) --> B[Catat transaksi]
    B --> C[Tampil konfirmasi + tanda terima]
    C --> D[Perbarui progres campaign]
    D --> E[Perbarui Donor Level & Badge]
```
