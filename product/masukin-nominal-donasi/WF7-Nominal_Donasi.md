# Screen: Masukkan Nominal Donasi (US-07)
Tujuan: donatur menentukan nominal donasi dan menyetujui ketentuan sebelum memilih metode pembayaran
Aksi utama: [Lanjut] (aktif bila nominal valid dan ketentuan dicentang)
Lebar 390px, tanpa warna. Tampilan: default, siap lanjut, error kosong, error bukan angka, error minimal, ketentuan belum dicentang.

## Layout Nominal Donasi (atas ke bawah)
1. AppBar: kembali, judul "Nominal Donasi"
2. Kartu ringkasan campaign
3. Input nominal dengan awalan Rp, bantuan "Minimal donasi Rp10.000"
4. Nominal cepat: Rp10.000, Rp25.000, Rp50.000, Rp100.000
5. Checkbox "Saya menyetujui Syarat dan Ketentuan"
6. [Lanjut] menempel di bawah

## Gambar (contoh)
```
+--------------------------------+
| [<]  Nominal Donasi            |
+--------------------------------+
| [foto] Warung Sembako Bu Siti  |
| Nominal donasi                 |
| [ Rp  50.000            ]      |
| [10rb][25rb][50rb][100rb]      |
| [x] Saya menyetujui Syarat...  |
| [ Lanjut ]                     |
+--------------------------------+
```

## Anatomi (nomor mengikuti wireframe)
| No | Elemen | Fungsi |
|---|---|---|
| 1 | App bar | Kembali ke Detail Campaign (US-06) |
| 2 | Ringkasan campaign | Foto kecil dan nama usaha |
| 3 | Input nominal | Angka rupiah, papan angka |
| 4 | Bantuan | Batas minimal donasi |
| 5 | Nominal cepat | Mengisi input dengan satu ketukan |
| 6 | Checkbox ketentuan | Persetujuan Syarat dan Ketentuan |
| 7 | Lanjut (nonaktif) | Aktif bila nominal valid dan ketentuan dicentang |
| 8 | Nominal terpilih | Satu pilihan menyala |
| 9 | Ketentuan dicentang | Syarat terpenuhi |
| 10 | Lanjut (aktif) | Ke Pilih Metode Pembayaran (US-08) |
| 11 | Error kosong | "Nominal wajib diisi" |
| 12 | Error bukan angka | "Nominal harus berupa angka" |
| 13 | Error minimal | "Minimal donasi Rp10.000" |
| 14 | Ketentuan belum dicentang | Kotak kosong |
| 15 | Petunjuk | "Centang persetujuan untuk melanjutkan" |
| 16 | Lanjut (nonaktif) | Tidak bisa diketuk |

## Perilaku (route)
- /donasi/nominal?campaign=:id
- /campaign/:id (kembali)
- /donasi/metode (US-08)
- /syarat-dan-ketentuan

## Validasi dan pesan
- Kosong: "Nominal wajib diisi"
- Bukan angka: "Nominal harus berupa angka"
- Di bawah minimal: "Minimal donasi Rp10.000"
- Ketentuan belum dicentang: "Centang persetujuan untuk melanjutkan"

## State
- Lanjut nonaktif sampai nominal valid dan ketentuan dicentang
- Pilihan cepat melepas bila user mengetik manual
- Loading Lanjut: "Memproses…"

## Flow (Mermaid)
```mermaid
flowchart TD
    A([Mulai]) --> B[Halaman Nominal Donasi]
    B --> C[Isi / pilih nominal]
    C --> D[Centang persetujuan ketentuan]
    D --> E{Nominal valid dan ketentuan disetujui?}
    E -->|Tidak| F[Pesan error] --> C
    E -->|Ya| G[Pilih Metode Pembayaran US-08]
```

## Prompt untuk Vibe Coder
```
Bangun layar layar Nominal Donasi sesuai wireframe ini dan mockup di /mockup/nominaldonasi/.
Ikuti layout, validasi, dan state di atas. Jangan menambah fitur di luar US-07.
```