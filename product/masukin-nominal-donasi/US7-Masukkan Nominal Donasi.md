## US-06 — Masukkan Nominal Donasi

**User Story:** Sebagai donatur, saya ingin menentukan nominal donasi dan menyetujui ketentuan, agar saya dapat berdonasi sesuai kemampuan.

**Acceptance Criteria:**
1. Tersedia input nominal dan pilihan nominal cepat.
2. Nominal tidak boleh kosong, harus angka, dan memenuhi batas minimal donasi (ditentukan tim produk).
3. Nominal tidak valid: tampil pesan error di bawah input.
4. Terdapat checkbox persetujuan ketentuan; tombol Lanjut aktif hanya jika ketentuan dicentang.
5. Tombol Lanjut membuka Pilih Metode Pembayaran (US-07).

```mermaid
flowchart TD
    A([Mulai]) --> B[Halaman Nominal Donasi]
    B --> C[Isi / pilih nominal]
    C --> D[Centang persetujuan ketentuan]
    D --> E{Nominal valid & ketentuan disetujui?}
    E -->|Tidak| F[Pesan error]
    F --> C
    E -->|Ya| G[Pilih Metode Pembayaran]
```
