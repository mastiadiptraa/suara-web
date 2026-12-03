# Alur dan Journey SUARA

> Menjelaskan rancangan layanan. SUARA masih dalam pengembangan.

## 1. Tiga langkah SUARA
1. **Donate.** Pilih usaha yang ingin kamu dukung, lalu berdonasi.
2. **Recover.** Dana dipakai untuk modal dan kebutuhan pemulihan.
3. **Continue.** Usaha berjalan lagi dan kebaikan terus berlanjut.

## 2. Journey donatur
| Tahap | Yang kamu lakukan | Yang SUARA tampilkan |
|---|---|---|
| Temukan | Menjelajah tanpa perlu masuk akun | Daftar campaign |
| Pilih | Membuka detail campaign | Foto, lokasi, label Terverifikasi, kebutuhan, progres, sisa hari |
| Donasi | Masuk, setujui pembagian dana, isi nominal, bayar | Simulasi pembagian, QRIS, dompet elektronik, virtual account |
| Pantau | Membuka Impact Tracker | Tahap dana, bukti, foto, timeline |
| Lanjutkan | Mendukung usaha lain | Ajakan ke campaign terdampak lainnya |
| Dihargai | Melihat level | Level, badge, riwayat dampak |

## 3. Journey penerima
1. Data kejadian bencana diterima dari BPBD.
2. Relawan bersama perangkat desa mengidentifikasi usaha terdampak.
3. Kebutuhan disusun, diverifikasi, dan kondisi awal didokumentasikan.
4. Campaign tayang.
5. Dana disalurkan ke pemasok, atau ke penerima dengan bukti pembelian.
6. Impact Tracker diperbarui.
7. Usaha kembali beroperasi dengan pendampingan.
8. Laporan akhir dampak menutup campaign.

## 4. Alur Impact Tracker (UF-13)
**Aktor:** Donatur yang sudah masuk akun.

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka Impact Tracker]
    B --> C{Sudah login?}
    C -->|Belum| C1[Register atau Login] --> B
    C -->|Sudah| D{Ada donasi settled?}
    D -->|Tidak| E[Keadaan kosong dan ajakan berdonasi] --> Z([Selesai])
    D -->|Ya| F{Data berhasil dimuat?}
    F -->|Tidak| F1[Pesan gagal dan Coba Lagi] --> F
    F -->|Ya| G[Ringkasan usaha dibantu dan usaha pulih]
    G --> H[Daftar campaign didukung]
    H --> I{Klik campaign?}
    I -->|Tidak| Z
    I -->|Ya| J[Detail Tracker: progres dan tahap dana]
    J --> M{Dana sudah disalurkan?}
    M -->|Belum| M1[Dana sedang dalam proses penyaluran]
    M -->|Ya| N[Riwayat penyaluran, rincian penggunaan, sisa dana]
    M1 --> Q[Kontribusi pribadi]
    N --> Q
    Q --> R{Ada foto dampak?}
    R -->|Tidak| R1[Belum ada foto dari usaha]
    R -->|Ya| S[Galeri, foto sebelum dan sesudah, perbesar dan geser]
    R1 --> V[Timeline status dan update terbaru]
    S --> V
    V --> W{Pilih aksi}
    W -->|Kembali| H
    W -->|Lihat campaign| X[Detail Campaign]
    W -->|Selesai| Z
```

### Isi halaman
- **Ringkasan:** jumlah usaha dibantu dan usaha pulih.
- **Daftar campaign:** foto, nama usaha, tanggal donasi, status terakhir, bar progres dana.
- **Detail:** target, terkumpul, persentase; tahap Terkumpul > Disalurkan > Dipakai; riwayat penyaluran (tanggal, nominal, keterangan); penggunaan per kategori (bahan baku, peralatan, sewa tempat) dan nota bila ada; sisa dana; kontribusi pribadi; galeri; timeline.

### Titik keputusan
| Kondisi | Hasil |
|---|---|
| Belum login | Register atau Login, lalu kembali ke Impact Tracker |
| Belum ada donasi settled | Keadaan kosong dan ajakan berdonasi |
| Data gagal dimuat | Pesan gagal dan tombol Coba Lagi |
| Dana belum disalurkan | "Dana sedang dalam proses penyaluran" |
| Belum ada foto | "Belum ada foto dari usaha" |

## 5. Status pemulihan usaha
| Status | Bukti |
|---|---|
| Terdampak | Foto kondisi, ringkasan kerugian, data wilayah BPBD |
| Terverifikasi | Nama relawan verifikator, tanggal verifikasi |
| Dana tersalurkan | Nota pembelian atau bukti transfer ke pemasok |
| Mulai beroperasi | Foto usaha, estimasi omzet awal |
| Pulih | Pernyataan penerima dan relawan, perkembangan omzet |
| Selesai | Laporan akhir penggunaan dana |

## Kontak
Email: official.suara2026@gmail.com
