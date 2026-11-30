# US-R03 · Logout Penerima Manfaat · Wireframe

## Alur layar

### 1. Akun — menu Akun
1. App bar: Akun · Tutup
2. Kartu profil: avatar, nama, usaha, KYC
3. Menu: Ubah profil · Data KYC · Bantuan
4. Tombol: Keluar dari akun

### 2. Konfirmasi — tanpa draf
5. Layar Akun (redup)
6. Judul: Keluar dari akun?
7. Data usaha dan KYC tetap aman
8. Tombol: Ya, keluar
9. Tombol: Batal

### 3. Konfirmasi — ada foto belum terkirim
10. Layar Akun (redup)
11. Judul: Keluar dari akun?
12. Peringatan: 2 foto disimpan sebagai draf
13. Tombol: Ya, keluar
14. Tombol: Batal

### 4. Keluar — sesi dihapus
15. Spinner
16. Teks status: Sedang keluar…

### 5. Landing tamu — mode tamu
17. App bar: SUARA · Masuk
18. Banner: Anda sudah keluar
19. Hero: tagline SUARA
20. Campaign terkini
21. Tombol: Masuk
22. Tombol: Daftar

### 6. Akses diblokir — tombol kembali atau tautan lama
23. Ikon kunci + judul
24. Penjelasan akses
25. Tombol: Masuk

### 7. Gagal keluar — jaringan lemah
26. Ikon dan judul: Belum bisa keluar
27. Periksa koneksi, lalu coba lagi
28. Tombol: Coba lagi
29. Tombol: Kembali ke akun

### 8. Login ulang — draf kembali tersedia
30. App bar: Dashboard Penerima
31. Kartu usaha: nama, status
32. Draft: 2 foto menunggu dikirim
33. Tombol: Kirim draf
34. Tombol: Tambah Update Perkembangan

---

## Tabel elemen dan fungsi

| No | Elemen | Fungsi |
|---:|---|---|
| 1 | App bar | Judul Akun dan tombol Tutup |
| 2 | Kartu profil | Avatar, nama pemilik, nama usaha, status KYC |
| 3 | Menu akun | Ubah profil usaha, Data KYC, Bantuan |
| 4 | Keluar dari akun | Membuka konfirmasi; dipisah dari menu lain (AC-1) |
| 5 | Layar Akun (redup) | Latar sheet; sentuh di luar sheet = Batal |
| 6 | Judul sheet | Pertanyaan konfirmasi (AC-2) |
| 7 | Penjelasan | Data tetap aman; perlu masuk lagi untuk membukanya |
| 8 | Ya, keluar | Menghapus sesi login (AC-5) |
| 9 | Batal | Menutup sheet, tetap di Dashboard (AC-4) |
| 10 | Layar Akun (redup) | Latar sheet |
| 11 | Judul sheet | Pertanyaan konfirmasi |
| 12 | Peringatan draf | Hanya tampil bila ada foto belum terkirim (AC-3) |
| 13 | Ya, keluar | Melanjutkan logout; draf tetap tersimpan (AC-8) |
| 14 | Batal | Membatalkan logout (AC-4) |
| 15 | Spinner | Menandakan sesi sedang dihapus |
| 16 | Teks status | Sedang keluar… |
| 17 | App bar | Logo SUARA dan tombol Masuk |
| 18 | Banner | Konfirmasi Anda sudah keluar dari akun |
| 19 | Hero | Tagline dan tujuan SUARA |
| 20 | Campaign terkini | Daftar campaign yang boleh dilihat tamu |
| 21 | Masuk | Ke halaman login |
| 22 | Daftar | Ke halaman register |
| 23 | Ikon kunci dan judul | Masuk dulu untuk membuka halaman ini |
| 24 | Penjelasan | Dashboard, KYC, riwayat update hanya untuk pemilik akun (AC-7) |
| 25 | Masuk | Ke halaman login |
| 26 | Ikon dan judul | Kabar logout belum berhasil |
| 27 | Penjelasan | Meminta pemeriksaan koneksi sebelum mencoba lagi |
| 28 | Coba lagi | Mengulang proses logout |
| 29 | Kembali ke akun | Membatalkan, kembali ke menu Akun |
| 30 | App bar | Judul Dashboard Penerima |
| 31 | Kartu usaha | Identitas usaha dan status |
| 32 | Info draf | Tampil bila ada draf tersimpan (AC-8) |
| 33 | Kirim draf | Mengirim draf ke tinjauan |
| 34 | Tambah Update Perkembangan | Memulai unggahan baru |
