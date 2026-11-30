# Screen: Profil dan Riwayat Donasi (US-12)
Tujuan: donatur melihat level, badge, ringkasan dampak, dan riwayat donasi
Aksi utama: ketuk item riwayat; [Lihat Impact Tracker]; [Jelajahi campaign]; [Masuk]; [Coba lagi]
Lebar 390px, tanpa warna. Tampilan: profil, riwayat, tanda terima, riwayat kosong, belum login, memuat, gagal memuat.

## Layout Profil (atas ke bawah)
1. AppBar: "Profil"
2. Kartu level
3. Judul "Dampak donasimu", tiga statistik, [Lihat Impact Tracker]
4. Judul "Riwayat donasi", daftar item

## Gambar (contoh)
```
+--------------------------------+
|  Profil                        |
+--------------------------------+
| (badge) Sari Wulandari         |
| Kind Voice  [=====....]        |
| Dampak: 3 dibantu 1 pulih      |
| Riwayat donasi                 |
| [foto] Warung ...  Rp50.000    |
+--------------------------------+
```

## Anatomi (nomor mengikuti wireframe)
| No | Elemen | Fungsi |
|---|---|---|
| 1 | App bar | Judul Profil |
| 2 | Kartu level | Nama, level, badge, progres |
| 3 | Judul dampak | Awal ringkasan |
| 4 | Ringkasan dampak | Usaha dibantu, pulih, jumlah donasi |
| 5 | Lihat Impact Tracker | Ke Impact Tracker (US-13) |
| 6 | Judul riwayat | Awal daftar |
| 7 | Item riwayat | Klik membuka tanda terima |
| 8 | Daftar riwayat | Campaign, nominal, tanggal, status |
| 9 | App bar | Kembali ke riwayat |
| 10 | Tanda terima | Detail transaksi |
| 11 | Kembali ke riwayat | Menutup tanda terima |
| 12 | Keadaan kosong | Ajakan menjelajahi campaign |
| 13 | Jelajahi campaign | Ke daftar campaign (US-05) |
| 14 | App bar | Judul |
| 15 | Ikon kunci | Halaman perlu login |
| 16 | Penjelasan | Alasan perlu masuk |
| 17 | Masuk | Ke Login lalu kembali ke Profil |
| 18 | Daftar | Ke Register lalu kembali ke Profil |
| 19 | Kerangka level | Placeholder saat memuat |
| 20 | Kerangka ringkasan | Placeholder |
| 21 | Kerangka riwayat | Placeholder |
| 22 | Ikon error | Data gagal dimuat |
| 23 | Pesan | Penjelasan |
| 24 | Coba lagi | Memuat ulang |

## Perilaku (route)
- /profil
- /riwayat/:id (tanda terima)
- /impact (US-13)
- /campaign (US-05)
- /login lalu kembali ke /profil

## Validasi dan pesan
- Hanya dapat diakses setelah login
- Belum ada donasi: keadaan kosong dengan ajakan
- Donasi direfund tidak dihitung ke ringkasan dampak

## State
- Default
- Kosong
- Belum login
- Memuat
- Gagal memuat

## Flow (Mermaid)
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

## Prompt untuk Vibe Coder
```
Bangun layar layar Profil sesuai wireframe ini dan mockup di /mockup/profilriwayat/.
Ikuti layout, validasi, dan state di atas. Jangan menambah fitur di luar US-12.
```