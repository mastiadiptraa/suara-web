# Screen: Impact Tracker (US-13)
Tujuan: donatur memantau perkembangan dana dan foto dampak dari usaha yang ia bantu
Aksi utama: ketuk kartu campaign; ketuk foto; [Lihat Campaign]; [Kembali ke daftar]; [Coba Lagi]; [Jelajahi campaign]
Lebar 390px, tanpa warna. Tampilan: daftar, detail dana, detail penyaluran, detail galeri, foto diperbesar, timeline, belum ada data, kosong, gagal memuat.

## Layout Daftar (atas ke bawah)
1. AppBar: "Impact Tracker"
2. Ringkasan: usaha dibantu, usaha pulih
3. Judul "Campaign yang kamu dukung"
4. Kartu tracker

## Gambar (contoh)
```
+--------------------------------+
|  Impact Tracker                |
+--------------------------------+
| [2 dibantu] [1 pulih]          |
| [foto] Warung Sembako Bu Siti  |
|        Dana disalurkan [====.] |
|        Donasi 5 Nov 2026       |
+--------------------------------+
```

## Anatomi (nomor mengikuti wireframe)
| No | Elemen | Fungsi |
|---|---|---|
| 1 | App bar | Judul Impact Tracker |
| 2 | Ringkasan | Usaha dibantu dan usaha pulih |
| 3 | Kartu campaign | Klik membuka detail tracker |
| 4 | App bar | Kembali ke daftar |
| 5 | Perkembangan dana | Target, terkumpul, persen |
| 6 | Tahap dana | Terkumpul, Disalurkan, Dipakai |
| 7 | Sisa dana | Dana belum dipakai |
| 8 | Kontribusi pribadi | Hanya terlihat donatur |
| 9 | Riwayat penyaluran | Tanggal, nominal, keterangan |
| 10 | Penggunaan dana | Per kategori |
| 11 | Baris kategori | Nominal, persen, nota |
| 12 | Galeri dampak | Judul bagian |
| 13 | Sebelum dan sesudah | Jika tersedia |
| 14 | Foto dampak | Ketuk untuk memperbesar |
| 15 | Catatan persetujuan | Foto orang hanya dengan persetujuan |
| 16 | Tutup | Kembali ke galeri |
| 17 | Foto besar | Zoom dan geser |
| 18 | Keterangan | Teks dan tanggal foto |
| 19 | Update usaha | Judul timeline |
| 20 | Item timeline | Status dan update |
| 21 | Lihat Campaign | Ke Detail Campaign |
| 22 | Kembali ke daftar | Ke daftar tracker |
| 23 | Dana belum disalurkan | Teks pengganti |
| 24 | Belum ada foto | Teks pengganti |
| 25 | Keadaan kosong | Ajakan berdonasi |
| 26 | Jelajahi campaign | Ke US-05 |
| 27 | Ikon error | Gagal memuat |
| 28 | Pesan | Penjelasan |
| 29 | Coba Lagi | Memuat ulang |

## Perilaku (route)
- /impact
- /impact/:campaignId
- /campaign/:id (US-06)
- /campaign (US-05)
- /login lalu kembali ke /impact

## Validasi dan pesan
- Hanya dapat diakses setelah login
- Kontribusi pribadi hanya terlihat donatur yang bersangkutan
- Donasi refund tidak dihitung
- Foto orang hanya jika penerima setuju; wajah anak tidak tampil
- Dana belum disalurkan: "Dana sedang dalam proses penyaluran"
- Belum ada foto: "Belum ada foto dari usaha"

## State
- Daftar
- Detail (dana, penyaluran, galeri, timeline)
- Foto diperbesar
- Belum ada data
- Kosong
- Gagal memuat

## Flow (Mermaid)
```mermaid
flowchart TD
    A([Mulai]) --> B[Buka Impact Tracker]
    B --> C{Sudah login?}
    C -->|Belum| C1[Register / Login] --> B
    C -->|Sudah| D{Ada donasi settled?}
    D -->|Tidak| E[Keadaan kosong]
    D -->|Ya| G[Ringkasan + daftar campaign]
    G --> J[Detail Tracker]
    J --> K[Dana, penyaluran, penggunaan, galeri, timeline]
```

## Prompt untuk Vibe Coder
```
Bangun layar layar Daftar Campaign sesuai wireframe ini dan mockup di /mockup/impacttracker/.
Ikuti layout, validasi, dan state di atas. Jangan menambah fitur di luar US-13.
```