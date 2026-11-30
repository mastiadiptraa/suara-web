# Screen: Voucher Mitra (US-14)
Tujuan: donatur level Change Maker ke atas menerima, menolak, dan memakai voucher mitra (PRIORITAS W, backlog)
Aksi utama: [Terima voucher]; [Tolak]; [Ya, tolak]; [Batal]; [Salin kode]; [Kembali ke profil]
Lebar 390px, tanpa warna. Tampilan: notifikasi, tawaran voucher, Voucher Saya, detail voucher, konfirmasi tolak, tidak tersedia.

## Layout Tawaran voucher (atas ke bawah)
1. AppBar: "Voucher"
2. StatusIcon tiket, judul "Kamu mendapat voucher"
3. Kartu voucher: mitra, jenis, masa berlaku
4. Banner: dibiayai penuh oleh mitra
5. [Terima voucher], [Tolak]

## Gambar (contoh)
```
+--------------------------------+
| [<]  Voucher                   |
+--------------------------------+
|          (tiket)               |
|   Kamu mendapat voucher        |
| Voucher potongan makan minum   |
| Nama Mitra - sampai 31 Des     |
| [Terima voucher]               |
| [Tolak]                        |
+--------------------------------+
```

## Anatomi (nomor mengikuti wireframe)
| No | Elemen | Fungsi |
|---|---|---|
| 1 | App bar | Judul Notifikasi |
| 2 | Notifikasi voucher | Ketuk membuka tawaran |
| 3 | App bar | Kembali |
| 4 | Ikon dan judul | Kabar voucher |
| 5 | Kartu tawaran | Mitra, jenis, masa berlaku, syarat |
| 6 | Catatan | Dibiayai penuh oleh mitra |
| 7 | Terima voucher | Masuk Voucher Saya |
| 8 | Tolak | Membuka konfirmasi |
| 9 | App bar | Kembali ke Profil |
| 10 | Filter status | Tersedia, Dipakai, Kedaluwarsa, Ditolak |
| 11 | Kartu voucher | Ketuk membuka detail |
| 12 | App bar | Kembali ke daftar |
| 13 | Mitra dan jenis | Identitas voucher |
| 14 | Kode | Ditunjukkan di mitra |
| 15 | Masa berlaku | Dan status |
| 16 | Syarat | Syarat penggunaan mitra |
| 17 | Dialog tolak | Penjelasan konsekuensi |
| 18 | Ya, tolak | Status Ditolak |
| 19 | Batal | Menutup dialog |
| 20 | Ikon kosong | Tidak ada voucher |
| 21 | Penjelasan | Level dan badge tetap |
| 22 | Kembali ke profil | Ke Profil |

## Perilaku (route)
- /notifikasi
- /voucher/tawaran/:id
- /profil/voucher (Voucher Saya)
- /profil/voucher/:id
- /profil (US-12)

## Validasi dan pesan
- Hanya level Change Maker, Impact Champion, SUARA Legend
- Voucher dibiayai penuh mitra, bukan dari donasi atau alokasi 5% (BR-44)
- Nilai kecil dan seragam per level
- Diberitahu setelah level tercapai; tidak tampil di halaman campaign dan pembayaran
- Tolak: status Ditolak, level dan badge tidak berubah
- Lewat masa berlaku otomatis Kedaluwarsa
- Voucher tidak tersedia: level dan badge tetap

## State
- Ditawarkan
- Tersedia
- Dipakai
- Kedaluwarsa
- Ditolak
- Tidak tersedia

## Flow (Mermaid)
```mermaid
flowchart TD
    A([Level baru - US-11]) --> B{Level >= Change Maker?}
    B -->|Tidak| Z1([Tanpa voucher])
    B -->|Ya| D{Voucher mitra tersedia?}
    D -->|Tidak| Z2([Tanpa voucher, level tetap])
    D -->|Ya| E[Notifikasi voucher]
    E --> G{Terima?}
    G -->|Tolak| H[Ditolak]
    G -->|Terima| I[Voucher Saya]
    I --> J{Dipakai sebelum kedaluwarsa?}
    J -->|Ya| K[Dipakai]
    J -->|Tidak| L[Kedaluwarsa]
```

## Prompt untuk Vibe Coder
```
Bangun layar layar Tawaran Voucher sesuai wireframe ini dan mockup di /mockup/vouchermitra/.
Ikuti layout, validasi, dan state di atas. Jangan menambah fitur di luar US-14.
```