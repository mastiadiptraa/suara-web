# Screen: Status Pembayaran (US-09)
Tujuan: donatur mengetahui hasil pembayaran: menunggu, berhasil, gagal, atau kedaluwarsa
Aksi utama: [Periksa lagi]; [Ganti metode]; [Lihat konfirmasi]; [Coba metode lain]; [Batalkan]
Lebar 390px, tanpa warna. Tampilan: memeriksa, menunggu, berhasil, gagal, kedaluwarsa, konfirmasi batal.

## Layout Semua status (atas ke bawah)
1. AppBar: judul "Status Pembayaran"
2. StatusIcon 96px, judul H2, penjelasan
3. Ringkasan donasi (jika relevan)
4. Banner catatan (gagal, kedaluwarsa)
5. Tombol sesuai status

## Gambar (contoh)
```
+--------------------------------+
| [<]  Status Pembayaran         |
+--------------------------------+
|            (jam)               |
|     Menunggu pembayaran        |
|  [Batas bayar 00:41:18]        |
| [Periksa lagi]                 |
| [Ganti metode]                 |
+--------------------------------+
```

## Anatomi (nomor mengikuti wireframe)
| No | Elemen | Fungsi |
|---|---|---|
| 1 | App bar | Judul dan tombol kembali |
| 2 | Ikon memuat | Pemeriksaan sedang berjalan |
| 3 | Judul | Memeriksa pembayaran |
| 4 | Penjelasan | Mohon tunggu |
| 5 | Ringkasan | Campaign dan nominal |
| 6 | Status menunggu | Belum ada konfirmasi dari penyedia |
| 7 | Batas bayar | Hitung mundur |
| 8 | Periksa lagi | Cek status manual |
| 9 | Ganti metode | Kembali ke pilih metode |
| 10 | Status berhasil | Pembayaran diterima |
| 11 | Penjelasan | Lanjut ke konfirmasi |
| 12 | Lihat konfirmasi | Ke Konfirmasi Donasi (US-10) |
| 13 | Status gagal | Pembayaran ditolak penyedia |
| 14 | Penjelasan | Alasan singkat |
| 15 | Catatan | Donasi tidak dihitung ke level dan progres |
| 16 | Coba metode lain | Kembali ke pilih metode |
| 17 | Batalkan | Membuka dialog konfirmasi |
| 18 | Status kedaluwarsa | Batas waktu habis |
| 19 | Penjelasan | Instruksi tidak berlaku |
| 20 | Coba metode lain | Kembali ke pilih metode |
| 21 | Dialog batal | Judul dan penjelasan |
| 22 | Ya, batalkan | Ke Detail Campaign |
| 23 | Tidak | Menutup dialog |

## Perilaku (route)
- /donasi/status
- /donasi/konfirmasi (US-09 file, Konfirmasi Donasi)
- /donasi/metode (US-08)
- /campaign/:id (Batalkan)

## Validasi dan pesan
- Status diperiksa otomatis dari penyedia pembayaran
- Gagal dan kedaluwarsa tidak dihitung ke level dan progres
- Menunggu ditampilkan jika belum ada konfirmasi

## State
- Memeriksa (loading)
- Menunggu
- Berhasil
- Gagal
- Kedaluwarsa
- Dialog batal

## Flow (Mermaid)
```mermaid
flowchart TD
    A([Mulai]) --> B[Sistem cek status pembayaran]
    B --> C{Pembayaran berhasil?}
    C -->|Ya| D[Konfirmasi Donasi]
    C -->|Belum| W[Menunggu pembayaran] --> B
    C -->|Tidak| E[Pesan gagal / kedaluwarsa]
    E --> F{Pilihan donatur}
    F -->|Coba metode lain| G[Pilih Metode Pembayaran]
    F -->|Batalkan| H[Detail Campaign]
```

## Prompt untuk Vibe Coder
```
Bangun layar layar Status Pembayaran sesuai wireframe ini dan mockup di /mockup/statuspembayaran/.
Ikuti layout, validasi, dan state di atas. Jangan menambah fitur di luar US-09.
```