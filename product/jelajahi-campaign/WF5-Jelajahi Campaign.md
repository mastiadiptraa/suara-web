# Screen: Jelajahi Campaign (US-05)
Tujuan: donatur dan tamu mencari serta memfilter campaign untuk menemukan usaha yang ingin dibantu
Aksi utama: [Cari], [Filter], [Terapkan], [Reset filter], ketuk kartu campaign
Lebar 390px, tanpa warna. Tampilan: daftar, filter, hasil filter, kosong, memuat, gagal memuat.

## Layout Daftar (atas ke bawah)
1. AppBar: judul "Jelajahi Campaign"
2. Kolom cari
3. Baris chip filter: Kategori, Wilayah, Jenis usaha
4. Daftar KartuCampaign: foto, kategori, sisa hari, nama, lokasi, progres, terkumpul, target

## Layout Lembar Filter (atas ke bawah)
1. Judul "Filter" dan tombol tutup
2. Select Kategori, Wilayah, Jenis usaha
3. [Terapkan]
4. Tautan [Reset]

## Layout Hasil kosong (atas ke bawah)
1. Ikon pencarian, judul "Campaign tidak ditemukan"
2. Penjelasan
3. [Reset filter]

## Gambar (contoh)
```
+--------------------------------+
| Jelajahi Campaign              |
+--------------------------------+
| ( Cari nama usaha ...  )       |
| [Kategori v][Wilayah v][Jenis v]|
| +----------------------------+ |
| | [foto]                     | |
| | Warung Sembako Bu Siti     | |
| | ======----  63%            | |
| +----------------------------+ |
+--------------------------------+
```

## Anatomi (nomor mengikuti wireframe)
| No | Elemen | Fungsi |
|---|---|---|
| 1 | App bar | Judul halaman, tanpa tombol kembali (halaman utama) |
| 2 | Kolom cari | Cari kata kunci nama usaha |
| 3 | Filter | Buka pilihan kategori, wilayah, jenis usaha |
| 4 | Kartu campaign | Foto, nama, target, progres; ketuk ke Detail (US-06) |
| 5 | Judul Filter | Judul lembar dan tombol tutup |
| 6 | Kategori | Pilih kategori |
| 7 | Wilayah | Pilih wilayah |
| 8 | Jenis usaha | Pilih jenis usaha |
| 9 | Terapkan | Terapkan kombinasi filter |
| 10 | Reset | Hapus semua filter |
| 11 | Chip filter aktif | Ketuk untuk menghapus satu filter |
| 12 | Jumlah hasil | Ringkasan hasil |
| 13 | Kartu hasil | Sama dengan kartu daftar |
| 14 | Ikon pencarian | Penanda hasil kosong |
| 15 | Pesan kosong | "Campaign tidak ditemukan" |
| 16 | Reset filter | Kembali ke daftar penuh |
| 17 | Skeleton | Placeholder saat memuat |
| 18 | Pesan gagal | Jaringan putus |
| 19 | Coba lagi | Ulangi pemuatan |

## Perilaku (route)
- /campaign (tanpa login)
- /campaign?q=&kategori=&wilayah=&jenis=
- /campaign/:id (Detail US-06)

## Validasi dan pesan
- Tidak ada hasil: "Campaign tidak ditemukan" + [Reset filter]
- Gagal memuat: "Belum bisa memuat campaign. Periksa koneksi lalu coba lagi."

## State
- Daftar: default, memuat (skeleton), gagal, kosong
- Filter dapat dikombinasikan dan dihapus per chip
- Dapat diakses tanpa login

## Flow (Mermaid)
```mermaid
flowchart TD
    A([Mulai]) --> B[Halaman Jelajahi Campaign]
    B --> C[Cari / pilih filter kategori, wilayah, jenis usaha]
    C --> D{Ada hasil?}
    D -->|Tidak| E[Pesan kosong + reset filter]
    E --> C
    D -->|Ya| F[Tampil daftar campaign]
    F --> G[Klik campaign]
    G --> H[Detail Campaign US-06]
```

## Prompt untuk Vibe Coder
```
Bangun layar layar Daftar Campaign sesuai wireframe ini dan mockup di /mockup/jelajahicampaign/.
Ikuti layout, validasi, dan state di atas. Jangan menambah fitur di luar US-05.
```