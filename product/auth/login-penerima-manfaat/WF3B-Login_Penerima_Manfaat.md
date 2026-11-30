# Screen: KYC Penerima Manfaat (US-03B)
Tujuan: penerima manfaat memverifikasi identitas dan usaha (KYC) agar bisa mengajukan campaign
Aksi utama: [Mulai verifikasi], [Lanjut] (tiap langkah), [Kirim pengajuan], [Perbaiki data], [Hubungi admin SUARA]
Lebar 390px, tanpa warna. Tampilan: mulai KYC, data diri, data usaha, rekening, persetujuan, error, menunggu, terverifikasi, perlu perbaikan, ditolak.

## Layout Mulai KYC (atas ke bawah)
1. AppBar: kembali, judul "Verifikasi KYC"
2. Chip status KYC
3. Header: judul, penjelasan
4. Daftar 4 langkah
5. Info draf tersimpan
6. [Mulai verifikasi]

## Layout langkah form (1–4) (atas ke bawah)
1. AppBar: kembali, judul langkah
2. Stepper (langkah x dari 4)
3. Langkah 1: nama sesuai KTP, NIK, unggah e-KTP, unggah selfie dengan KTP
4. Langkah 2: nama usaha, jenis usaha, alamat dan wilayah, deskripsi kondisi, foto usaha, NIB (opsional)
5. Langkah 3: info, bank, nomor rekening, nama pemilik
6. Langkah 4: ringkasan, 2 checkbox, info keamanan, [Kirim pengajuan]
7. Bar aksi bawah: [Lanjut]

## Layout menunggu (atas ke bawah)
1. StatusIcon jam, judul "Pengajuan diterima"
2. Chip "Menunggu verifikasi"
3. Linimasa: diterima, diperiksa, hasil
4. Tautan "Hubungi admin SUARA"

## Layout terverifikasi (atas ke bawah)
1. StatusIcon centang, judul "KYC terverifikasi"
2. Chip "Terverifikasi"
3. [Ke Dashboard Penerima]

## Layout perlu perbaikan (atas ke bawah)
1. StatusIcon peringatan, judul "Perlu perbaikan"
2. Chip "Perlu perbaikan"
3. Kartu alasan per data
4. Info batas pengajuan ulang
5. [Perbaiki data]

## Layout ditolak (atas ke bawah)
1. StatusIcon silang, judul "Pengajuan belum bisa dilanjutkan"
2. Chip "Ditolak"
3. Kartu alasan dari admin
4. [Hubungi admin SUARA], tautan "Kembali"

## Gambar (contoh)
```
+--------------------------------+
| [<]  Data diri                 |
+--------------------------------+
| ====  ----  ----  ----          |
| Langkah 1 dari 4               |
| Nama lengkap (sesuai KTP)      |
| [ input ]                      |
| NIK                            |
| [ input 16 digit ]             |
| Foto e-KTP                     |
| [ unggah ]                     |
| Foto selfie sambil pegang KTP  |
| [ unggah ]                     |
+--------------------------------+
| [ Lanjut ]                     |
+--------------------------------+
```

## Anatomi (nomor mengikuti wireframe)
| No | Elemen | Fungsi |
|---|---|---|
| 1 | App bar | Kembali dan judul "Verifikasi KYC" |
| 2 | Chip status KYC | Status saat ini: Belum diajukan |
| 3 | Judul dan penjelasan | Tujuan KYC |
| 4 | Daftar langkah | Empat langkah pengisian |
| 5 | Info draf | Progres tersimpan otomatis |
| 6 | Mulai verifikasi | Aksi utama: ke Data diri |
| 7 | App bar langkah | Kembali ke langkah sebelumnya |
| 8 | Stepper | Posisi langkah (dari 4) |
| 9 | Nama lengkap | Input wajib, sesuai KTP |
| 10 | NIK | Input wajib, 16 digit |
| 11 | Foto e-KTP | Unggah wajib, harus jelas |
| 12 | Foto selfie + KTP | Unggah wajib |
| 13 | Lanjut | Aksi utama: validasi langkah, ke berikutnya |
| 14 | Nama usaha | Input wajib |
| 15 | Jenis usaha | Pilihan wajib |
| 16 | Alamat dan wilayah | Input wajib |
| 17 | Deskripsi kondisi usaha | Teks wajib |
| 18 | Foto usaha | Unggah wajib |
| 19 | Izin usaha (NIB) | Input opsional |
| 20 | Info rekening | Nama pemilik harus sesuai KTP |
| 21 | Bank | Pilihan wajib |
| 22 | Nomor rekening | Input wajib |
| 23 | Nama pemilik rekening | Input wajib, sesuai KTP |
| 24 | Ringkasan data | Kelengkapan tiga langkah |
| 25 | Checkbox syarat | Wajib: S&K dan perlindungan data |
| 26 | Checkbox dokumentasi | Wajib: foto usaha untuk Impact Tracker |
| 27 | Info keamanan | Data terenkripsi, tidak tampil publik |
| 28 | Kirim pengajuan | Aksi utama: validasi akhir, kirim |
| 29 | Pesan error | Per kolom yang salah |
| 30 | Ikon jam | Pengajuan sedang diperiksa |
| 31 | Chip status | Menunggu verifikasi |
| 32 | Pesan diterima | Tunggu notifikasi hasil |
| 33 | Linimasa | Diterima, diperiksa, hasil |
| 34 | Hubungi admin | Tautan bantuan |
| 35 | Ikon centang | Lolos verifikasi |
| 36 | Chip status | Terverifikasi |
| 37 | Pesan | Kini bisa mengajukan campaign |
| 38 | Ke Dashboard Penerima | Aksi utama |
| 39 | Ikon dan judul | Perlu perbaikan |
| 40 | Chip status | Perlu perbaikan |
| 41 | Alasan per data | Data ditandai dan alasannya |
| 42 | Info batas | Batas pengajuan ulang |
| 43 | Perbaiki data | Aksi utama: buka data ditandai |
| 44 | Ikon dan judul | Ditolak atau batas tercapai |
| 45 | Chip status | Ditolak |
| 46 | Alasan penolakan | Penjelasan dari admin |
| 47 | Hubungi admin SUARA | Aksi utama |
| 48 | Kembali | Tautan sekunder |

## Perilaku (route)
- /kyc (mulai; dibuka bila status belum diajukan atau perlu perbaikan)
- /kyc/data-diri
- /kyc/data-usaha
- /kyc/rekening
- /kyc/persetujuan
- /kyc/status (menunggu, terverifikasi, perlu perbaikan, ditolak)
- /penerima/dashboard
- /bantuan/admin

## Validasi dan pesan
- NIK bukan 16 digit angka: "NIK harus 16 digit angka"
- NIK sudah dipakai: "NIK sudah terdaftar pada akun lain"
- Foto buram: "Foto kurang jelas. Unggah ulang foto yang terang dan tidak buram."
- Selfie kosong: "Foto selfie wajib diunggah"
- Nama pemilik rekening tidak sesuai KTP: "Nama pemilik rekening harus sesuai dengan nama di KTP"
- Checkbox belum dicentang: "Setujui untuk melanjutkan"

## State
- Status KYC: belum diajukan, menunggu verifikasi, perlu perbaikan, terverifikasi, ditolak
- Form: default, fokus, error per kolom, loading ("Mengirim…"), error jaringan (draf tetap tersimpan)
- Draf tersimpan otomatis tiap kolom
- Pengajuan ulang: tombol [Perbaiki data] aktif selama batas belum tercapai

## Flow (Mermaid)
```mermaid
flowchart TD
    A([Mulai]) --> B[Masuk akun]
    B --> C{Status KYC}
    C -->|Terverifikasi| C1[Dashboard Penerima]
    C -->|Belum diajukan atau perlu perbaikan| D[Halaman KYC]
    C -->|Menunggu verifikasi| C2[Tampil status]
    D --> E[Data diri] --> F[Data usaha] --> G[Data rekening] --> H[Persetujuan]
    H --> I{Lengkap dan lolos validasi?}
    I -->|Tidak| J[Error per kolom] --> E
    I -->|Ya| K[Kirim pengajuan] --> L[Menunggu verifikasi]
    L --> M[Admin memeriksa] --> N{Hasil}
    N -->|Terverifikasi| O[Terverifikasi] --> C1
    N -->|Perlu perbaikan| P[Perlu perbaikan] --> Q{Batas belum tercapai?}
    Q -->|Ya| D
    Q -->|Tidak| R[Hubungi admin]
    N -->|Ditolak| S[Ditolak] --> R
```

## Prompt untuk Vibe Coder
```
Bangun layar layar Mulai KYC dan Data diri sesuai wireframe ini dan mockup di /mockup/kycpenerima/.
Ikuti layout, validasi, dan state di atas. Jangan menambah fitur di luar US-03B.
```