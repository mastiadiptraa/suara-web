# Screen: Donor Level dan Badge (US-11)
Tujuan: donatur melihat level dan badge yang naik otomatis dari total donasi settled
Aksi utama: [Lihat semua level]; [Lihat profil]; [Nanti saja]; [Jelajahi campaign]
Lebar 390px, tanpa warna. Tampilan: level di profil, daftar level, naik level, belum donasi, turun karena refund, SUARA Legend, profil publik.

## Layout Level di profil (atas ke bawah)
1. AppBar: "Profil"
2. Kartu level: badge, nama, bar progres, teks sisa
3. Penjelasan singkat
4. [Lihat semua level]

## Gambar (contoh)
```
+--------------------------------+
|  Profil                        |
+--------------------------------+
| (badge) Kind Voice             |
| [=====.......] 62%             |
| Rp132.000 lagi ke Impact Voice |
| [Lihat semua level]            |
+--------------------------------+
```

## Anatomi (nomor mengikuti wireframe)
| No | Elemen | Fungsi |
|---|---|---|
| 1 | App bar | Judul halaman |
| 2 | Kartu level | Badge dan nama level |
| 3 | Bar progres | Progres ke level berikutnya |
| 4 | Teks progres | Sisa menuju level berikutnya |
| 5 | Lihat semua level | Ke daftar level |
| 6 | App bar | Kembali ke profil |
| 7 | Daftar level | Enam level dan ambang total donasi |
| 8 | Catatan | Dasar perhitungan |
| 9 | Dialog naik level | Notifikasi apresiasi |
| 10 | Lihat profil | Ke profil |
| 11 | Nanti saja | Menutup dialog |
| 12 | Kartu level kosong | Badge terkunci |
| 13 | Teks | Belum ada donasi settled |
| 14 | Jelajahi campaign | Ke daftar campaign (US-05) |
| 15 | Banner | Level turun karena refund |
| 16 | Kartu SUARA Legend | Level tertinggi |
| 17 | Teks | Tidak ada level berikutnya |
| 18 | Nama dan badge | Identitas donatur |
| 19 | Nama level | Satu-satunya info prestasi |
| 20 | Catatan | Nominal dan peringkat tidak tampil |

## Perilaku (route)
- /profil
- /profil/level
- /campaign (US-05)

## Validasi dan pesan
- Level dari donasi settled bersih refund
- Ambang: 1–100.000; 100.001–350.000; 350.001–1.000.000; 1.000.001–5.000.000; 5.000.001–9.999.999; ≥ 10.000.000
- Publik hanya melihat level, bukan nominal atau peringkat
- Kenaikan level memicu notifikasi

## State
- Level dengan progres
- Naik level (dialog)
- Belum ada level
- Turun karena refund
- Level tertinggi

## Flow (Mermaid)
```mermaid
flowchart TD
    A([Mulai]) --> B[Ambil total donasi settled bersih refund]
    B --> C[Tentukan level sesuai ambang]
    C --> D{Level naik?}
    D -->|Ya| E[Perbarui badge + kirim notifikasi apresiasi]
    D -->|Tidak| F[Perbarui progres saja]
    E --> G[Simpan di profil]
    F --> G
```

## Prompt untuk Vibe Coder
```
Bangun layar layar Level di Profil sesuai wireframe ini dan mockup di /mockup/donorlevel/.
Ikuti layout, validasi, dan state di atas. Jangan menambah fitur di luar US-11.
```