## US-R02 — Wireframe dan Mockup: Upload Foto Perkembangan Usaha (Penerima Manfaat)

**Kode:** FR-22A (mendukung FR-18 Status Tracker, FR-20 Impact Update, FR-22 Galeri Dokumentasi)
**Prioritas:** Post-MVP
**Peran:** UI/UX Designer
**Pengguna:** Penerima manfaat · **Pendamping:** Relawan · **Peninjau:** Relawan / Admin SUARA
**Berkas visual:** `SUARA_US-R02_Mockup_Alur.png` dan `SUARA_US-R02_Wireframe_Alur.png`

**User Story:** Sebagai penerima manfaat, saya ingin mengunggah foto perkembangan usaha saya, agar donatur dapat melihat usaha saya kembali berjalan dan perkembangan pemulihan saya tercatat di Impact Tracker.

---

### 1. Prinsip Desain

Penerima memiliki literasi digital terbatas dan didampingi relawan, sehingga desain mengikuti prinsip berikut:

- **Satu tugas per layar:** unggah dibagi tiga langkah (jenis update, foto, keterangan) dengan penanda "Langkah 1 dari 3".
- **Tombol besar:** tinggi sekitar 50 px, bentuk kapsul, satu tombol utama per layar.
- **Bahasa sederhana:** kalimat pendek, status memakai kata dan warna (hijau, kuning, merah), bukan warna saja.
- **Kesalahan jelas:** pesan error muncul di kolom yang salah, memakai kalimat yang menyebut cara memperbaikinya.
- **Aman dari kehilangan data:** bila gagal kirim, update tersimpan sebagai draf dan tidak perlu diisi ulang.
- **Privasi:** pernyataan izin orang di foto wajib dicentang; dokumen identitas dan data KYC tidak pernah tampil.

### 2. Alur Layar

```mermaid
flowchart LR
    A[1 Dashboard] -->|tambah| B[2 Jenis update]
    B -->|lanjut| C[3 Tambah foto]
    C -->|lanjut| D[4 Keterangan]
    D -->|kirim| E[5 Terkirim]
    E -->|riwayat| F[6 Riwayat update]
    A -. KYC/dana belum siap .-> G[7 Menu nonaktif]
    D -. data tidak valid .-> H[8 Error validasi]
    D -. jaringan gagal .-> I[9 Gagal kirim, draf]
    F -->|Perlu diperbaiki: unggah ulang| C
```

| No | Layar | Kapan tampil |
|---|---|---|
| 1 | Dashboard | Setelah masuk dengan OTP; menu aktif bila KYC terverifikasi dan dana tersalurkan |
| 2 | Jenis update | Setelah memilih usaha dan menekan Tambah Update Perkembangan |
| 3 | Tambah foto | Setelah memilih jenis update |
| 4 | Keterangan | Setelah foto dipilih |
| 5 | Terkirim | Setelah pengiriman berhasil; status Menunggu tinjauan |
| 6 | Riwayat update | Dari Terkirim atau Dashboard; memuat status tiap update |
| 7 | Menu nonaktif | KYC belum terverifikasi atau dana belum tersalurkan **[Usulan]** |
| 8 | Error validasi | Format atau ukuran foto tidak sesuai, atau keterangan kosong |
| 9 | Gagal kirim | Jaringan lemah; update tersimpan sebagai draf |

---

### 3. Wireframe

**Layar 1 · Dashboard** (menu utama penerima)
```
+------------------------------+
| (1) App bar: Dashboard       |
|      Penerima                |
| (2) Kartu usaha: nama,       |
|      status                  |
| (3) Tambah Update            |
|      Perkembangan            |
| (4) Riwayat update (ringkas) |
+------------------------------+
```

**Layar 2 · Jenis update** (langkah 1 dari 3)
```
+------------------------------+
| (5) App bar: Kembali ·       |
|      Langkah 1/3             |
| (6) Pilihan: Usaha mulai     |
|      beroperasi ·            |
|      Perkembangan usaha ·    |
|      Usaha pulih             |
| (7) [ Lanjut ]               |
+------------------------------+
```

**Layar 3 · Tambah foto** (langkah 2 dari 3)
```
+------------------------------+
| (8) App bar: Kembali ·       |
|      Langkah 2/3             |
| (9) Ambil foto               |
| (10) [ Pilih dari galeri ]   |
| (11) Foto terpilih (maks. 5) |
| (12) JPG atau PNG, maks. 5 MB |
| (13) [ Lanjut ]              |
+------------------------------+
```

**Layar 4 · Keterangan** (langkah 3 dari 3)
```
+------------------------------+
| (14) App bar: Kembali ·      |
|      Langkah 3/3             |
| (15) Strip foto              |
| (16) Keterangan foto (wajib) |
| (17) Tanggal foto (opsional) |
| (18) Centang: orang di foto  |
|      mengizinkan             |
| (19) [ Kirim update ]        |
+------------------------------+
```

**Layar 5 · Terkirim** (menunggu tinjauan)
```
+------------------------------+
| (20) Ikon dan "Update        |
|      diterima"               |
| (21) Status: Menunggu        |
|      tinjauan                |
| (22) [ Lihat riwayat update ] |
| (23) [ Kembali ke dashboard ] |
+------------------------------+
```

**Layar 6 · Riwayat update** (status tiap update)
```
+------------------------------+
| (24) App bar: Kembali · Judul |
| (25) Kartu: Ditampilkan      |
| (26) Kartu: Menunggu tinjauan |
| (27) Kartu: Perlu diperbaiki |
|      + alasan                |
| (28) [ Unggah ulang ]        |
+------------------------------+
```

**Layar 7 · Menu nonaktif** (KYC atau dana belum siap)
```
+------------------------------+
| (29) App bar: Dashboard      |
|      Penerima                |
| (30) Kartu usaha             |
| (31) Tombol nonaktif         |
| (32) Pesan alasan            |
+------------------------------+
```

**Layar 8 · Error validasi** (per kolom)
```
+------------------------------+
| (33) App bar: Kembali ·      |
|      Langkah 3/3             |
| (34) Error foto: format atau |
|      ukuran                  |
| (35) Kolom keterangan + error |
| (36) Kirim update (nonaktif) |
+------------------------------+
```

**Layar 9 · Gagal kirim** (tersimpan sebagai draf)
```
+------------------------------+
| (37) Ikon dan "Belum         |
|      terkirim"               |
| (38) Info: tersimpan sebagai |
|      draf                    |
| (39) [ Kirim ulang ]         |
| (40) [ Kembali ke dashboard ] |
+------------------------------+
```

### 4. Tabel Elemen

| No | Elemen | Fungsi |
|---|---|---|
| 1 | App bar | Judul dan tombol keluar |
| 2 | Kartu usaha | Memilih campaign/usaha yang diperbarui |
| 3 | Tambah Update Perkembangan | Memulai unggah; aktif jika KYC terverifikasi dan dana tersalurkan |
| 4 | Riwayat ringkas | Ketuk membuka Riwayat update |
| 5 | App bar | Kembali dan penanda langkah |
| 6 | Pilihan jenis update | Memilih satu dari tiga jenis update |
| 7 | Lanjut | Ke langkah foto |
| 8 | App bar | Kembali dan penanda langkah |
| 9 | Ambil foto | Membuka kamera |
| 10 | Pilih dari galeri | Memilih foto tersimpan |
| 11 | Daftar foto | Pratinjau, hapus foto, penghitung jumlah |
| 12 | Catatan format | Batas format dan ukuran (usulan 5 MB) |
| 13 | Lanjut | Ke langkah keterangan |
| 14 | App bar | Kembali dan penanda langkah |
| 15 | Strip foto | Pratinjau foto terpilih |
| 16 | Keterangan foto | Wajib diisi, mis. "Warung kembali buka" |
| 17 | Tanggal foto | Tanggal pengambilan; tanggal pembaruan dicatat sistem |
| 18 | Centang izin | Wajib bila ada orang; foto anak tidak tampil wajahnya |
| 19 | Kirim update | Mengirim ke tinjauan |
| 20 | Ikon dan judul | Kabar pengiriman berhasil |
| 21 | Penjelasan status | Foto diperiksa relawan atau admin sebelum tampil |
| 22 | Lihat riwayat update | Ke Riwayat update |
| 23 | Kembali ke dashboard | Ke Dashboard |
| 24 | App bar | Kembali ke Dashboard |
| 25 | Kartu Ditampilkan | Jenis, tanggal, jumlah foto, status |
| 26 | Kartu Menunggu tinjauan | Update sedang ditinjau |
| 27 | Kartu Perlu diperbaiki | Alasan jelas dari peninjau |
| 28 | Unggah ulang | Kembali ke langkah foto |
| 29 | App bar | Judul |
| 30 | Kartu usaha | Identitas usaha |
| 31 | Tombol nonaktif | Tidak dapat ditekan |
| 32 | Pesan alasan | Menjelaskan syarat belum terpenuhi dan menawarkan bantuan relawan |
| 33 | App bar | Kembali |
| 34 | Error foto | Pesan error per foto |
| 35 | Error keterangan | Pesan error pada kolom yang salah |
| 36 | Kirim nonaktif | Tidak dapat dikirim sebelum diperbaiki |
| 37 | Ikon dan judul | Kabar gagal kirim (jaringan lemah) |
| 38 | Info draf | Tidak perlu mengisi ulang |
| 39 | Kirim ulang | Mengirim draf |
| 40 | Kembali ke dashboard | Ke Dashboard |

---

### 5. Mockup (Panduan Visual)

| Aspek | Keputusan |
|---|---|
| Font | Poppins saja; isi 12–15 px, judul layar 16–23 px, tanpa font tulisan tangan |
| Warna | Navy `#0B3C8C` untuk judul dan tombol utama, biru `#1F5FC8` untuk penanda langkah, latar `#EAF2FC` |
| Status | Ditampilkan hijau `#0C7A53` di latar `#DDF5EA`; Menunggu tinjauan kuning `#7A5200` di `#FFF0CC`; Perlu diperbaiki merah `#A3162A` di `#FDE3E6` |
| Penanda langkah | Tiga batang tipis, batang aktif berwarna biru |
| Pilihan jenis update | Kartu besar dengan tombol radio; kartu terpilih bertepi navy |
| Foto | Grid 3 kolom, slot kosong bergaris putus-putus, penghitung "3 dari 5 foto" |
| Error | Bingkai merah, ikon tanda seru di foto bermasalah, pesan merah di bawah kolom |
| Tombol nonaktif | Abu-abu `#D9E1EE`, dengan penjelasan alasan di bawahnya |
| Pemberitahuan penting | Kartu kuning dengan judul tebal, tanpa nada menyalahkan |

**Isi mockup per layar**
1. **Dashboard:** sapaan, kartu usaha dengan status dana, tombol besar Tambah Update Perkembangan, riwayat ringkas.
2. **Jenis update:** tiga kartu pilihan beserta contoh singkat.
3. **Tambah foto:** tombol Ambil foto dan Pilih galeri, grid lima slot, catatan format.
4. **Keterangan:** kolom keterangan wajib, tanggal foto opsional, kartu centang izin orang di foto.
5. **Terkirim:** ikon centang hijau, status Menunggu tinjauan, penjelasan singkat.
6. **Riwayat update:** tiga kartu dengan status berbeda; kartu Perlu diperbaiki memuat alasan dan tombol Unggah ulang.
7. **Menu nonaktif:** tombol abu-abu dan pesan alasan.
8. **Error validasi:** foto bermasalah bertanda merah, kolom keterangan kosong dengan pesan error, tombol Kirim nonaktif.
9. **Gagal kirim:** ikon peringatan, kartu draf, tombol Kirim ulang.

---

### 6. Kepatuhan terhadap Acceptance Criteria

| AC | Terpenuhi di |
|---|---|
| 1 Masuk Dashboard dengan OTP | Layar 1 (OTP berada di alur Login, di luar layar ini) |
| 2 Menu aktif/nonaktif **[Usulan]** | Layar 1 dan 7, elemen 3 dan 32 |
| 3 Pilih campaign/usaha | Layar 1, elemen 2 |
| 4 Jenis update | Layar 2, elemen 6 |
| 5 Kamera atau galeri | Layar 3, elemen 9–10 |
| 6 Maks. 5 foto, JPG/PNG, ukuran maks. | Layar 3, elemen 11–12 |
| 7 Keterangan wajib | Layar 4 dan 8, elemen 16 dan 35 |
| 8 Tanggal pembaruan otomatis, tanggal foto opsional | Layar 4, elemen 17 |
| 9 Izin orang di foto | Layar 4, elemen 18 |
| 10 Error per kolom | Layar 8, elemen 34–35 |
| 11 Menunggu tinjauan dan notifikasi | Layar 5, elemen 20–21 |
| 12 Gagal kirim jadi draf | Layar 9, elemen 37–39 |
| 13 Tinjauan relawan/admin **[Usulan]** | Status pada Layar 5 dan 6; layar peninjau berada di panel relawan/admin |
| 14 Disetujui: tampil, status Ditampilkan | Layar 6, elemen 25 |
| 15 Perlu diperbaiki beserta alasan | Layar 6, elemen 27–28 |
| 16 Riwayat dan status | Layar 6 |
| 17 Relawan unggah atas nama penerima | Aplikasi relawan (di luar layar ini); usulan: kartu riwayat memberi label nama pengunggah |
| 18–19 Privasi dan hanya milik sendiri | Layar 4 (centang izin), Layar 6 (hanya update sendiri) |

### 7. Usulan untuk Pertanyaan Terbuka

1. **Perlu ditinjau sebelum tampil?** Ya, relawan atau admin meninjau (layar 5 dan 6 sudah memuat status tinjauan).
2. **Unggah sebelum dana tersalurkan?** Tidak; sesuai AC 2, menu nonaktif dengan pesan alasan (layar 7). Kondisi awal usaha pasca-bencana ditangani lewat verifikasi relawan.
3. **Batas ukuran dan jumlah?** Usulan 5 MB per foto dan 5 foto per update; batas jumlah update per bulan perlu ditetapkan tim.
4. **Nota pembelian?** Fitur terpisah, agar layar foto tetap sederhana.
5. **Siapa pengunggah?** Penerima sendiri dengan pendampingan; relawan dapat mengunggah atas nama penerima.
6. **Foto yang sudah tampil boleh ditarik?** Penerima mengajukan penarikan lewat relawan/admin, tidak langsung menghapus.

> Catatan: nama, foto, tanggal, dan angka pada desain adalah data ilustrasi untuk prototipe.
