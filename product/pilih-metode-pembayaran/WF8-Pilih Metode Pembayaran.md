# Screen: Pilih Metode Pembayaran (US-08)
Tujuan: donatur memilih metode pembayaran dan menerima instruksi pembayaran dengan batas waktu
Aksi utama: ketuk kartu metode; [Saya sudah membayar]; [Ganti metode]
Lebar 390px, tanpa warna. Tampilan: pilih metode, instruksi QRIS, instruksi e-wallet, instruksi VA, waktu habis.

## Layout Pilih metode (atas ke bawah)
1. AppBar: kembali, judul "Pembayaran"
2. Kartu ringkasan: campaign dan nominal
3. Judul "Pilih metode pembayaran"
4. Kartu metode: QRIS, E-wallet, Virtual account

## Layout Instruksi (atas ke bawah)
1. Ringkasan
2. Pencacah waktu "Bayar dalam 00:59:42"
3. Isi sesuai metode: kode QR, tautan e-wallet, atau nomor VA
4. Langkah membayar
5. [Saya sudah membayar], [Ganti metode]

## Layout Waktu habis (atas ke bawah)
1. StatusIcon jam, judul "Waktu pembayaran habis"
2. Penjelasan
3. [Pilih metode lagi]

## Gambar (contoh)
```
+--------------------------------+
| [<]  Pembayaran                |
+--------------------------------+
| [foto] Warung Sembako  Rp50.000|
| Pilih metode pembayaran        |
| ( ) QRIS                       |
| ( ) E-wallet                   |
| ( ) Virtual account            |
+--------------------------------+
```

## Anatomi (nomor mengikuti wireframe)
| No | Elemen | Fungsi |
|---|---|---|
| 1 | App bar | Kembali ke Nominal Donasi (US-07) |
| 2 | Ringkasan | Campaign dan nominal |
| 3 | Judul pilihan | Instruksi memilih |
| 4 | QRIS | Menampilkan kode QR |
| 5 | E-wallet | Menampilkan tautan |
| 6 | Virtual account | Menampilkan nomor VA |
| 7 | Batas waktu | Hitung mundur pembayaran |
| 8 | Kode QR | Dipindai di aplikasi pembayaran |
| 9 | Langkah membayar | Petunjuk singkat |
| 10 | Saya sudah membayar | Ke Cek Status Pembayaran |
| 11 | Ganti metode | Kembali ke Pilih Metode |
| 12 | Tautan e-wallet | Tautan pembayaran |
| 13 | Buka aplikasi | Membuka aplikasi e-wallet |
| 14 | Saya sudah membayar | Ke Cek Status Pembayaran |
| 15 | Nomor VA | Nomor dan tombol salin |
| 16 | Saya sudah membayar | Ke Cek Status Pembayaran |
| 17 | Ikon jam dan judul | Waktu habis |
| 18 | Penjelasan | Instruksi tidak berlaku lagi |
| 19 | Pilih metode lagi | Buat instruksi baru |

## Perilaku (route)
- /donasi/metode
- /donasi/bayar?metode=qris|ewallet|va
- /donasi/status (Cek Status Pembayaran)
- /donasi/nominal (US-07)

## Validasi dan pesan
- Instruksi berlaku sampai batas waktu (usulan 1 jam)
- Ganti metode hanya sebelum pembayaran
- Waktu habis: "Waktu pembayaran habis"

## State
- Pilih metode: default, terpilih
- Instruksi: hitung mundur berjalan
- Waktu habis: instruksi tidak berlaku
- Loading "Saya sudah membayar": "Memeriksa…"

## Flow (Mermaid)
```mermaid
flowchart TD
    A([Mulai]) --> B[Ringkasan donasi]
    B --> C[Pilih QRIS / e-wallet / virtual account]
    C --> D[Tampil instruksi + batas waktu]
    D --> E[Donatur melakukan pembayaran]
    E --> F[Cek Status Pembayaran]
    D -.->|Ganti metode| C
```

## Prompt untuk Vibe Coder
```
Bangun layar layar Pilih Metode sesuai wireframe ini dan mockup di /mockup/metodepembayaran/.
Ikuti layout, validasi, dan state di atas. Jangan menambah fitur di luar US-08.
```