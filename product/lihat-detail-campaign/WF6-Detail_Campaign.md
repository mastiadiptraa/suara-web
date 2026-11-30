# Screen: Detail Campaign dan Keputusan Berdonasi (US-06)
Tujuan: donatur membaca informasi campaign dan memutuskan berdonasi
Aksi utama: [Donasi Sekarang]; [Masuk] dan [Daftar] bila belum login
Lebar 390px, tanpa warna. Tampilan: detail, target tercapai, berakhir, perlu masuk, gagal memuat.

## Layout Detail (atas ke bawah)
1. AppBar: kembali, judul "Detail Campaign"
2. Foto utama
3. Kategori, lokasi, nama usaha
4. Blok progres: terkumpul, target, persen, sisa hari
5. Kartu profil penerima
6. Kondisi usaha
7. Kebutuhan dana
8. [Donasi Sekarang] menempel di bawah

## Layout Target tercapai atau berakhir (atas ke bawah)
1. Sama dengan Detail
2. Chip status
3. [Donasi Sekarang] nonaktif
4. Tautan "Lihat campaign lain"

## Layout Perlu masuk (atas ke bawah)
1. Lembar bawah di atas Detail
2. Judul "Masuk untuk berdonasi", penjelasan
3. [Masuk], [Daftar], tautan "Nanti saja"

## Gambar (contoh)
```
+--------------------------------+
| [<]  Detail Campaign           |
+--------------------------------+
| [ foto usaha ]                 |
| Warung Sembako Bu Siti         |
| Rp13.450.000 / Rp21.100.000    |
| ======----  63%               |
| Profil penerima                |
| Kondisi usaha, kebutuhan       |
| [ Donasi Sekarang ]            |
+--------------------------------+
```

## Anatomi (nomor mengikuti wireframe)
| No | Elemen | Fungsi |
|---|---|---|
| 1 | App bar | Kembali ke Daftar Campaign (US-05) |
| 2 | Foto utama | Foto usaha terdampak |
| 3 | Nama dan lokasi | Nama usaha, kategori, daerah |
| 4 | Target dan progres | Terkumpul, target, persen, sisa hari |
| 5 | Profil penerima | Nama dan status verifikasi |
| 6 | Kondisi dan kebutuhan | Cerita kondisi usaha dan kebutuhan dana |
| 7 | Donasi Sekarang | Keputusan: ke Nominal atau Login |
| 8 | Status target | "Target tercapai" |
| 9 | Donasi (nonaktif) | Tidak bisa diketuk |
| 10 | Lihat campaign lain | Ke Daftar Campaign |
| 11 | Status berakhir | "Campaign berakhir" |
| 12 | Donasi (nonaktif) | Tidak bisa diketuk |
| 13 | Judul lembar | Masuk untuk berdonasi |
| 14 | Penjelasan | Perlu akun untuk berdonasi |
| 15 | Masuk | Ke Login Donatur (US-03A) |
| 16 | Daftar | Ke Register Donatur (US-02B) |
| 17 | Nanti saja | Tutup lembar, tetap di Detail |
| 18 | Pesan gagal | Jaringan putus |
| 19 | Coba lagi | Ulangi pemuatan |
| 20 | Kembali ke Daftar | Ke US-05 |

## Perilaku (route)
- /campaign/:id
- /masuk (US-03A)
- /daftar (US-02B)
- /donasi/nominal (US-07)
- /campaign (US-05)

## Validasi dan pesan
- Donasi hanya aktif bila campaign berjalan
- Belum login: arahkan ke Login atau Register, lalu ke Nominal
- Gagal memuat: "Belum bisa memuat campaign. Periksa koneksi lalu coba lagi."

## State
- Detail: default, target tercapai, berakhir, memuat, gagal
- Tombol donasi: aktif atau nonaktif
- Lembar Perlu Masuk untuk tamu

## Flow (Mermaid)
```mermaid
flowchart TD
    A([Mulai]) --> B[Detail Campaign]
    B --> C{Ingin berdonasi?}
    C -->|Tidak| D[Kembali ke Daftar Campaign]
    C -->|Ya| E{Sudah login?}
    E -->|Belum| F[Login / Register] --> G
    E -->|Sudah| G[Masukkan Nominal Donasi]
```

## Prompt untuk Vibe Coder
```
Bangun layar layar Detail Campaign sesuai wireframe ini dan mockup di /mockup/detailcampaign/.
Ikuti layout, validasi, dan state di atas. Jangan menambah fitur di luar US-06.
```