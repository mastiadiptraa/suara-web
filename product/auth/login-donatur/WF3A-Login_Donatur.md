# Screen: Login Donatur (US-03A)
Tujuan: donatur masuk dengan email atau nomor ponsel dan OTP agar donasi, level, dan dampak tercatat
Aksi utama: [Kirim kode OTP] (Masuk), [Verifikasi] (OTP), [Daftar] (belum terdaftar)
Lebar 390px, tanpa warna. Tampilan: masuk default, masuk error, OTP, OTP error, dibatasi sementara, belum terdaftar.

## Layout Masuk (atas ke bawah)
1. AppBar: tombol kembali, judul "Masuk"
2. Header: judul, penjelasan
3. FormField Email atau nomor ponsel (wajib), bantuan
4. [Kirim kode OTP]
5. Tautan "Belum punya akun? Daftar"

## Layout OTP (atas ke bawah)
1. AppBar: kembali, judul "Verifikasi"
2. Header: judul, info tujuan kode
3. OtpInput: 6 kotak
4. Timer: "Kirim ulang kode dalam 00:45"
5. [Verifikasi]
6. Tautan "Ubah email atau nomor"
7. State error: kotak bertanda error, pesan, [Kirim ulang OTP]

## Layout dibatasi sementara (atas ke bawah)
1. AppBar
2. StatusIcon jam, judul "Terlalu banyak percobaan"
3. Penjelasan dan hitung mundur 05:00
4. [Coba lagi dalam 05:00] nonaktif
5. Tautan "Kembali ke Masuk"

## Layout belum terdaftar (atas ke bawah)
1. AppBar
2. StatusIcon info, judul "Email ini belum terdaftar", penjelasan
3. [Daftar] dan [Ubah data]

## Gambar (contoh)
```
+--------------------------------+
| [<]  Masuk                     |
+--------------------------------+
| Masuk ke SUARA                 |
| penjelasan singkat             |
| Email atau nomor ponsel        |
| [ input ]                      |
| [ Kirim kode OTP ]             |
| Belum punya akun? Daftar       |
+--------------------------------+
```

## Anatomi (nomor mengikuti wireframe)
| No | Elemen | Fungsi |
|---|---|---|
| 1 | App bar | Tombol kembali dan judul halaman |
| 2 | Judul dan penjelasan | Tujuan masuk |
| 3 | Email atau nomor ponsel | Input wajib, tujuan OTP |
| 4 | Kirim kode OTP | Aksi utama: validasi, cek akun, kirim OTP |
| 5 | Tautan Daftar | Ke Register bila belum punya akun |
| 6 | Pesan error format | Format email atau nomor tidak valid |
| 7 | Judul dan info OTP | Menyebut tujuan kode |
| 8 | Kotak OTP | Enam digit kode |
| 9 | Kirim ulang | Timer, lalu minta kode baru |
| 10 | Verifikasi | Aksi utama: cek kode, buat sesi |
| 11 | Ubah email atau nomor | Kembali ke Masuk |
| 12 | Pesan error OTP | Kode salah atau kedaluwarsa |
| 13 | Kirim ulang OTP | Minta kode baru |
| 14 | Ikon jam dan judul | Akses dibatasi sementara |
| 15 | Penjelasan dan hitung mundur | Sisa waktu tunggu |
| 16 | Coba lagi | Nonaktif sampai hitung mundur habis |
| 17 | Kembali ke Masuk | Tautan sekunder |
| 18 | Pesan belum terdaftar | Email atau nomor belum punya akun |
| 19 | Daftar | Aksi utama: ke Register (US-02B) |
| 20 | Ubah data | Kembali ke Masuk |

## Perilaku (route)
- /masuk (dibuka dari Landing Page atau tombol Donasi)
- /masuk/otp
- /masuk/dibatasi
- /masuk/belum-terdaftar
- /daftar (Register Donatur US-02B)
- /donasi/nominal (asal tombol Donasi)
- / (Landing Page)

## Validasi dan pesan
- Format email atau nomor ponsel salah: "Format email atau nomor ponsel tidak valid"
- OTP salah atau kedaluwarsa: "Kode OTP salah atau sudah kedaluwarsa."
- Batas percobaan tercapai: "Terlalu banyak percobaan. Coba lagi dalam 05:00."

## State
- Masuk: default, error format, loading ("Memproses…"), error jaringan ("Belum bisa masuk. Coba lagi.")
- OTP: default (timer), error, loading ("Memeriksa…")
- Dibatasi: hitung mundur, tombol nonaktif lalu aktif
- Sesi login tetap aktif sampai Logout

## Flow (Mermaid)
```mermaid
flowchart TD
    A([Mulai]) --> B[Halaman Masuk]
    B --> C[Input email atau nomor ponsel]
    C --> D{Format valid?}
    D -->|Tidak| E[Pesan error] --> C
    D -->|Ya| F{Sudah terdaftar?}
    F -->|Belum| G[Pesan belum terdaftar, tombol Daftar] --> H[Register US-02B]
    F -->|Ya| I[Kirim OTP] --> J[Input OTP]
    J --> K{OTP benar?}
    K -->|Tidak| L{Batas percobaan tercapai?}
    L -->|Belum| M[Input ulang atau kirim ulang] --> J
    L -->|Ya| N[Tunggu sebelum mencoba lagi] --> C
    K -->|Ya| O[Sesi login dibuat]
    O --> P{Dari tombol Donasi?}
    P -->|Ya| Q[Masukkan Nominal Donasi]
    P -->|Tidak| R[Landing Page]
```

## Prompt untuk Vibe Coder
```
Bangun layar layar Masuk sesuai wireframe ini dan mockup di /mockup/logindonatur/.
Ikuti layout, validasi, dan state di atas. Jangan menambah fitur di luar US-03A.
```