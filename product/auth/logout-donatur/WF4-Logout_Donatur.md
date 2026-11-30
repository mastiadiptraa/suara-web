# Screen: Logout Donatur (US-04)
Tujuan: donatur keluar dari akun dengan konfirmasi agar akun aman di perangkat bersama
Aksi utama: [Logout] (Profil), [Ya, keluar] dan [Batal] (dialog)
Lebar 390px, tanpa warna. Tampilan: menu profil, konfirmasi, landing tamu, akses terkunci, gagal keluar.

## Layout Menu Profil (atas ke bawah)
1. AppBar: judul "Profil"
2. Info akun: avatar, nama, email
3. Daftar menu: Riwayat donasi, Impact tracker, Pengaturan akun
4. [Logout] outline di bawah

## Layout Dialog konfirmasi (atas ke bawah)
1. Lapisan gelap di atas Profil
2. Dialog: judul "Keluar dari akun?", penjelasan
3. [Ya, keluar] utama, [Batal] sekunder

## Layout Landing Page tamu (atas ke bawah)
1. AppBar: logo, tautan Masuk
2. Hero dan ajakan
3. Snackbar "Kamu sudah keluar dari akun."
4. [Jelajahi Campaign], [Masuk atau Daftar]

## Layout Akses terkunci (atas ke bawah)
1. AppBar
2. StatusIcon kunci, judul "Masuk untuk melanjutkan"
3. [Masuk], [Daftar]

## Gambar (contoh)
```
+--------------------------------+
| Profil                         |
+--------------------------------+
| (o) Budi Santoso               |
| Riwayat donasi              >  |
| Impact tracker              >  |
| Pengaturan akun             >  |
| [ Logout ]                     |
+--------------------------------+
```

## Anatomi (nomor mengikuti wireframe)
| No | Elemen | Fungsi |
|---|---|---|
| 1 | App bar | Judul halaman Profil |
| 2 | Info akun | Avatar, nama, email |
| 3 | Daftar menu | Riwayat, impact tracker, pengaturan |
| 4 | Logout | Memunculkan dialog konfirmasi |
| 5 | Judul dan penjelasan dialog | "Keluar dari akun?" |
| 6 | Ya, keluar | Hapus sesi, ke Landing Page |
| 7 | Batal | Tutup dialog, tetap di Profil |
| 8 | Pesan keluar | Konfirmasi bahwa user sudah keluar |
| 9 | Hero dan ajakan | Isi Landing Page mode tamu |
| 10 | Jelajahi Campaign | Ke US-05 tanpa login |
| 11 | Masuk atau Daftar | Ke Login atau Register |
| 12 | Ikon kunci dan judul | Halaman dikunci |
| 13 | Penjelasan | Perlu login untuk lanjut |
| 14 | Masuk | Ke Login Donatur (US-03A) |
| 15 | Daftar | Ke Register Donatur (US-02B) |
| 16 | Pesan error | Gagal keluar, sesi masih aktif |
| 17 | Coba lagi | Ulangi permintaan logout |

## Perilaku (route)
- /profil
- /profil (dialog logout)
- / (Landing Page, mode tamu)
- /masuk (US-03A)
- /daftar (US-02B)
- /campaign (US-05)

## Validasi dan pesan
- Konfirmasi wajib sebelum sesi dihapus
- Gagal keluar: "Belum bisa keluar. Periksa koneksi lalu coba lagi."

## State
- Dialog: default, loading ("Memproses…")
- Setelah logout: sesi dihapus, halaman pribadi dikunci
- Gagal keluar: sesi tetap aktif

## Flow (Mermaid)
```mermaid
flowchart TD
    A([Mulai]) --> B[Menu Profil]
    B --> C[Klik Logout]
    C --> D{Konfirmasi?}
    D -->|Batal| E[Tetap di Profil]
    D -->|Ya| F[Hapus sesi]
    F --> G[Landing Page mode tamu]
```

## Prompt untuk Vibe Coder
```
Bangun layar layar Menu Profil sesuai wireframe ini dan mockup di /mockup/logoutdonatur/.
Ikuti layout, validasi, dan state di atas. Jangan menambah fitur di luar US-04.
```