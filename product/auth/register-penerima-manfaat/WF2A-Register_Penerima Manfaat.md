# Screen: Daftar Penerima Manfaat (US-03A)
Tujuan: calon penerima manfaat membuat akun agar bisa ikut KYC dan mengajukan campaign
Aksi utama: [Daftar] (form), [Verifikasi] (OTP), [Lengkapi KYC] (akun aktif)
Lebar 390px, tanpa warna. Enam tampilan: form default, form error, OTP, OTP error, akun aktif, sudah terdaftar.

## Layout form (atas ke bawah)
1. AppBar: tombol kembali, judul "Daftar Penerima Manfaat"
2. Header: judul, penjelasan singkat
3. FormField Nama lengkap (wajib)
4. FormField Nomor ponsel aktif (wajib), bantuan "Kode OTP akan dikirim ke nomor ini"
5. FormField Email (opsional)
6. CheckboxField: syarat dan ketentuan serta kebijakan privasi (wajib)
7. [Daftar]
8. Tautan "Sudah punya akun? Masuk"

## Layout OTP
1. AppBar: kembali, judul "Verifikasi nomor"
2. Header: judul, info nomor tujuan
3. OtpInput: 6 kotak
4. Timer: "Kirim ulang kode dalam 00:45"
5. [Verifikasi]
6. Tautan "Ubah nomor"
State error: kotak OTP bertanda error, pesan error, [Verifikasi], [Kirim ulang OTP]

## Layout akun aktif
1. StatusIcon centang, judul "Akun aktif"
2. Chip "Status KYC: Belum diajukan"
3. Pesan "Lengkapi KYC untuk dapat mengajukan campaign"
4. [Lengkapi KYC]

## Layout sudah terdaftar
1. AppBar
2. StatusIcon info, judul "Nomor ini sudah terdaftar", penjelasan
3. [Masuk] dan [Ubah nomor]

## Gambar (form default)
```
+--------------------------------+
| [<]  Daftar Penerima Manfaat   |  AppBar
+--------------------------------+
| Buat akun penerima manfaat     |
| penjelasan singkat             |
| Nama lengkap                   |
| [ input ]                      |
| Nomor ponsel aktif             |
| [ input ]                      |
| Email (opsional)               |
| [ input ]                      |
| [ ] Setuju syarat dan privasi  |
| [ Daftar ]                     |
| Sudah punya akun? Masuk        |
+--------------------------------+
```
Gambar OTP:
```
+--------------------------------+
| [<]  Verifikasi nomor          |
+--------------------------------+
| Masukkan kode OTP              |
| Kami mengirim kode ke 0812...  |
| [ ][ ][ ][ ][ ][ ]             |
| Kirim ulang kode dalam 00:45   |
| [ Verifikasi ]                 |
| Ubah nomor                     |
+--------------------------------+
```

## Anatomi (nomor mengikuti wireframe)
| No | Elemen | Fungsi |
|---|---|---|
| 1 | AppBar | Tombol kembali dan judul halaman |
| 2 | Judul dan penjelasan | Tujuan mendaftar |
| 3 | Nama lengkap | Input wajib |
| 4 | Nomor ponsel aktif | Input wajib, tujuan OTP |
| 5 | Email | Input opsional |
| 6 | Checkbox syarat | Setuju syarat dan privasi |
| 7 | Daftar | Aksi utama: validasi, kirim OTP |
| 8 | Tautan Masuk | Ke Login bila sudah punya akun |
| 9 | Pesan error | Muncul per kolom yang salah |
| 10 | Judul dan info OTP | Menyebut nomor tujuan kode |
| 11 | Kotak OTP | Enam digit kode |
| 12 | Kirim ulang | Timer, lalu minta kode baru |
| 13 | Verifikasi | Aksi utama: cek kode OTP |
| 14 | Pesan error OTP | Kode salah atau kedaluwarsa |
| 15 | Kirim ulang OTP | Minta kode baru |
| 16 | Akun aktif | Konfirmasi akun sudah dibuat |
| 17 | Status KYC | Menampilkan "Belum diajukan" |
| 18 | Pesan KYC | Lengkapi KYC untuk mengajukan campaign |
| 19 | Lengkapi KYC | Aksi utama: ke US-03B |
| 20 | Pesan sudah terdaftar | Nomor atau email sudah dipakai |
| 21 | Masuk | Aksi utama: ke Login |
| 22 | Ubah nomor | Kembali ke form |

## Perilaku
- Halaman dibuka dari Landing Page atau halaman Masuk; terpisah dari pendaftaran donatur
- [Daftar] -> validasi; valid dan belum terdaftar -> kirim OTP -> /daftar-penerima/otp
- [Daftar], nomor atau email sudah terdaftar -> /daftar-penerima/sudah-terdaftar
- [Verifikasi], OTP benar -> akun dibuat, aktif, KYC "Belum diajukan" -> /daftar-penerima/berhasil
- [Kirim ulang OTP] -> kode baru, timer diulang
- [Lengkapi KYC] -> /kyc-penerima (US-03B)
- Tautan Masuk, [Masuk] -> /login
- [Ubah nomor] -> kembali ke form dengan data terisi
- Akun Penerima Manfaat terpisah dari akun Donatur
- Penerima belum bisa mengajukan campaign sebelum KYC Terverifikasi

## Validasi
- Nama lengkap: wajib. Pesan: "Nama lengkap wajib diisi"
- Nomor ponsel: wajib, format Indonesia (08… atau +62…). Pesan: "Nomor ponsel tidak valid. Contoh: 081234567890"
- Email: opsional, format email bila diisi. Pesan: "Format email tidak valid. Contoh: nama@email.com"
- Checkbox: wajib. Pesan: "Setujui syarat dan ketentuan untuk melanjutkan"
- OTP: 6 digit. Salah atau kedaluwarsa: "Kode OTP salah atau sudah kedaluwarsa."

## State
- Daftar: Loading "Memproses…" (tombol nonaktif); Error jaringan "Belum bisa mendaftar. Coba lagi."
- Verifikasi: Loading "Memeriksa…"; aktif hanya bila 6 digit terisi
- Timer kirim ulang 60 detik dan masa berlaku OTP 5 menit (usulan, belum ditentukan)

## Pertanyaan terbuka (dari user story)
1. Satu nomor atau email boleh dipakai di akun Donatur dan Penerima Manfaat?
2. Nomor ponsel wajib dan email opsional (dipakai di desain ini)?
3. Penerima mendaftar sendiri, atau didaftarkan admin?
4. Login Penerima Manfaat perlu story terpisah (US-03C)?

## Flow
```mermaid
flowchart TD
  A([Mulai]) --> B[Daftar Penerima Manfaat]
  B --> C{Data valid?}
  C -->|Tidak| D[Pesan error per kolom]
  D --> B
  C -->|Ya| E{Sudah terdaftar?}
  E -->|Ya| F[Sudah terdaftar, tombol Masuk]
  F --> G[Halaman Login]
  E -->|Belum| H[Kirim OTP]
  H --> I[Input OTP]
  I --> J{OTP benar?}
  J -->|Tidak| K[Input ulang atau kirim ulang]
  K --> I
  J -->|Ya| L[Akun aktif, KYC Belum diajukan]
  L --> M[KYC Penerima Manfaat US-03B]
```

## Prompt ke Vibe Coder
```
Baca /docs/wireframe.md,
lalu buat layar Daftar Penerima Manfaat.
Ikuti urutan layout, perilaku, dan validasi.
Pakai token di /docs/tokens.css.
Jangan menambah elemen lain.
```
