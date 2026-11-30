# Screen: Register Donatur (US-02B)
Tujuan: calon donatur membuat akun dengan email atau nomor ponsel agar donasi, level, dan dampak tercatat
Aksi utama: [Daftar] (form), [Verifikasi] (OTP), [Lanjut ke donasi] atau [Ke Beranda] (akun aktif)
Lebar 390px, tanpa warna. Tampilan: form default, form error, OTP, OTP error, akun aktif, sudah terdaftar.

## Layout form (atas ke bawah)
1. AppBar: tombol kembali, judul "Daftar"
2. Header: judul, penjelasan singkat
3. FormField Nama (wajib)
4. FormField Email atau nomor ponsel (wajib), bantuan "Kode OTP akan dikirim ke email atau nomor ini"
5. CheckboxField: syarat dan ketentuan (wajib)
6. [Daftar]
7. Tautan "Sudah punya akun? Masuk"

## Layout OTP (atas ke bawah)
1. AppBar: kembali, judul "Verifikasi"
2. Header: judul, info tujuan kode
3. OtpInput: 6 kotak
4. Timer: "Kirim ulang kode dalam 00:45"
5. [Verifikasi]
6. Tautan "Ubah email atau nomor"
7. State error: kotak bertanda error, pesan, [Kirim ulang OTP]

## Layout akun aktif (atas ke bawah)
1. StatusIcon centang, judul "Akun aktif"
2. Pesan donasi dan level tercatat
3. [Lanjut ke donasi] atau [Ke Beranda] sesuai asal

## Layout sudah terdaftar (atas ke bawah)
1. AppBar
2. StatusIcon info, judul "Email ini sudah terdaftar", penjelasan
3. [Masuk] dan [Ubah data]

## Gambar (contoh)
```
+--------------------------------+
| [<]  Daftar                    |
+--------------------------------+
| Buat akun donatur              |
| penjelasan singkat             |
| Nama                           |
| [ input ]                      |
| Email atau nomor ponsel        |
| [ input ]                      |
| [ ] Setuju syarat dan ketentuan|
| [ Daftar ]                     |
| Sudah punya akun? Masuk        |
+--------------------------------+
```

## Anatomi (nomor mengikuti wireframe)
| No | Elemen | Fungsi |
|---|---|---|
| 1 | App bar | Tombol kembali dan judul halaman |
| 2 | Judul dan penjelasan | Tujuan mendaftar |
| 3 | Nama | Input wajib |
| 4 | Email atau nomor ponsel | Input wajib, tujuan OTP |
| 5 | Checkbox syarat | Setuju syarat dan ketentuan |
| 6 | Daftar | Aksi utama: validasi, kirim OTP |
| 7 | Tautan Masuk | Ke Login bila sudah punya akun |
| 8 | Pesan error | Muncul per kolom yang salah |
| 9 | Judul dan info OTP | Menyebut tujuan kode |
| 10 | Kotak OTP | Enam digit kode |
| 11 | Kirim ulang | Timer, lalu minta kode baru |
| 12 | Verifikasi | Aksi utama: cek kode OTP |
| 13 | Ubah email atau nomor | Kembali ke form |
| 14 | Pesan error OTP | Kode salah atau kedaluwarsa |
| 15 | Kirim ulang OTP | Minta kode baru |
| 16 | Akun aktif | Konfirmasi akun dibuat |
| 17 | Pesan sukses | Donasi dan level akan tercatat |
| 18 | Lanjut | Aksi utama: ke Nominal Donasi atau Landing Page |
| 19 | Pesan sudah terdaftar | Email atau nomor sudah dipakai |
| 20 | Masuk | Aksi utama: ke Login (US-03A) |
| 21 | Ubah data | Kembali ke form |

## Perilaku (route)
- /daftar (dibuka dari Landing Page atau tombol Donasi)
- /daftar/otp
- /daftar/sudah-terdaftar
- /masuk (Login Donatur US-03A)
- /donasi/nominal (asal tombol Donasi)
- / (Landing Page)

## Validasi dan pesan
- Nama kosong: "Nama wajib diisi"
- Format email atau nomor ponsel salah: "Format email atau nomor ponsel tidak valid"
- Syarat belum dicentang: "Setujui syarat dan ketentuan untuk melanjutkan"
- OTP salah atau kedaluwarsa: "Kode OTP salah atau sudah kedaluwarsa."

## State
- Form: default, error per kolom, loading ("Memproses…"), error jaringan ("Belum bisa mendaftar. Coba lagi.")
- OTP: default (timer), error, loading ("Memeriksa…")
- Akun aktif: sukses, sesi login dibuat otomatis

## Flow (Mermaid)
```mermaid
flowchart TD
    A([Mulai]) --> B[Halaman Daftar]
    B --> C[Isi nama, email atau nomor ponsel, centang syarat]
    C --> D{Data valid dan syarat disetujui?}
    D -->|Tidak| E[Pesan error] --> C
    D -->|Ya| F{Sudah terdaftar?}
    F -->|Ya| G[Pesan sudah terdaftar, tombol Masuk] --> H[Login US-03A]
    F -->|Belum| I[Kirim OTP] --> J[Input OTP]
    J --> K{OTP benar?}
    K -->|Tidak| L[Input ulang atau kirim ulang] --> J
    K -->|Ya| M[Akun aktif, otomatis login]
    M --> N{Dari tombol Donasi?}
    N -->|Ya| O[Masukkan Nominal Donasi]
    N -->|Tidak| P[Landing Page]
```

## Prompt untuk Vibe Coder
```
Bangun layar Form Daftar Donatur sesuai wireframe ini dan mockup di /mockup/registerdonatur/.
Ikuti layout, validasi, dan state di atas. Jangan menambah fitur di luar US-02B.
```