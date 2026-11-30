# Screen: Konfirmasi Donasi (US-10)
Tujuan: donatur menerima konfirmasi dan tanda terima setelah pembayaran berhasil
Aksi utama: [Lihat riwayat donasi]; [Kembali ke campaign]; [Lihat profil]; [Coba lagi]
Lebar 390px, tanpa warna. Tampilan: konfirmasi, progres campaign, naik level, gagal memuat, tanda terima dari riwayat.

## Layout Konfirmasi (atas ke bawah)
1. AppBar: judul "Konfirmasi Donasi"
2. StatusIcon centang, judul "Donasimu tercatat"
3. Kartu tanda terima
4. [Lihat riwayat donasi], [Kembali ke campaign]

## Gambar (contoh)
```
+--------------------------------+
|      Konfirmasi Donasi         |
+--------------------------------+
|            (centang)           |
|       Donasimu tercatat        |
| ID transaksi  SUARA-...0048    |
| Campaign      Warung Sembako   |
| Nominal       Rp50.000         |
| [Lihat riwayat donasi]         |
+--------------------------------+
```

## Anatomi (nomor mengikuti wireframe)
| No | Elemen | Fungsi |
|---|---|---|
| 1 | App bar | Judul halaman |
| 2 | Ikon dan judul | Donasi tercatat |
| 3 | Ucapan | Terima kasih |
| 4 | Tanda terima | Bukti donasi tercatat |
| 5 | Lihat riwayat donasi | Ke Riwayat Donasi (US-12) |
| 6 | Kembali ke campaign | Ke Detail Campaign |
| 7 | Judul | Progres diperbarui |
| 8 | Kartu campaign | Bar progres terbaru |
| 9 | Catatan | Kontribusi masuk ke progres |
| 10 | Lihat riwayat | Ke Riwayat Donasi |
| 11 | Dialog naik level | Muncul jika level naik |
| 12 | Lihat profil | Ke Profil (US-11) |
| 13 | Nanti saja | Menutup dialog |
| 14 | Ikon error | Gagal memuat tanda terima |
| 15 | Pesan | Donasi sudah tercatat |
| 16 | Coba lagi | Memuat ulang |
| 17 | Lihat riwayat | Ke Riwayat Donasi |
| 18 | App bar | Kembali ke riwayat |
| 19 | Tanda terima | Detail transaksi |
| 20 | Catatan | Status transaksi |
| 21 | Kembali ke riwayat | Ke Riwayat Donasi |

## Perilaku (route)
- /donasi/konfirmasi
- /riwayat (US-12 Riwayat Donasi)
- /profil (US-11 Level dan Badge)
- /campaign/:id

## Validasi dan pesan
- Transaksi tercatat: ID, campaign, nominal, metode, waktu
- Progres campaign diperbarui sesuai nominal
- Setelah konfirmasi, level dan badge diperbarui

## State
- Konfirmasi
- Progres diperbarui
- Dialog naik level
- Gagal memuat
- Tanda terima dari riwayat

## Flow (Mermaid)
```mermaid
flowchart TD
    A([Mulai]) --> B[Catat transaksi]
    B --> C[Tampil konfirmasi + tanda terima]
    C --> D[Perbarui progres campaign]
    D --> E[Perbarui Donor Level & Badge]
```

## Prompt untuk Vibe Coder
```
Bangun layar layar Konfirmasi sesuai wireframe ini dan mockup di /mockup/konfirmasidonasi/.
Ikuti layout, validasi, dan state di atas. Jangan menambah fitur di luar US-10.
```