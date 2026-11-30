# Screen: Landing Page (US-01)
Tujuan: donatur memahami SUARA dan memilih campaign untuk didukung
Aksi utama: [Jelajahi campaign]
Lebar 390px, tanpa warna, satu halaman yang di-scroll. Di canvas dipotong jadi 6 bagian berjajar supaya mudah dibaca.

## Layout (atas ke bawah)
1. AppBar: Logo, Masuk (link), [Daftar]
2. HeroSection: Chip, Judul "Bantu usaha bangkit, lanjutkan kebaikan", paragraf, [Jelajahi campaign], [Daftar gratis], FotoCampaign
3. AboutSection: label, judul, paragraf, StepCard x3 (Donate, Recover, Continue)
4. StatsGrid: StatTile x4 (campaign aktif, lapis verifikasi, tahap berbukti, dana untuk penerima)
5. TrustList: TrustItem x3 (Dana terbuka, Bukti tiap tahap, Izin PUB aktif)
6. CampaignCarousel: Lihat semua, CampaignCard x3 (geser ke samping), PageDots
7. FeatureList: FeatureCard x3 (Jelajahi Campaign, Donasi, Impact Tracker)
8. CtaBanner: judul, [Daftar gratis], [Masuk]
9. Footer: Logo, tagline, catatan data ilustrasi

## Anatomi (nomor mengikuti wireframe)
| No | Elemen | Fungsi |
|---|---|---|
| 1 | App bar | Logo, masuk, dan daftar |
| 2 | Judul hero | Tagline dan tujuan SUARA |
| 3 | Jelajahi campaign | Aksi utama: buka daftar campaign |
| 4 | Daftar gratis | Buka halaman daftar |
| 5 | Foto campaign | Bukti visual, terverifikasi |
| 6 | Tentang SUARA | Tiga langkah: Donate, Recover, Continue |
| 7 | Angka ringkas | Empat statistik platform |
| 8 | Transparansi | Tiga alasan donatur bisa percaya |
| 9 | Campaign terkini | Tiga kartu, digeser ke samping |
| 10 | Fitur utama | Jelajahi, Donasi, Impact Tracker |
| 11 | Ajakan penutup | Daftar gratis atau masuk |
| 12 | Footer | Logo dan catatan data ilustrasi |

## Gambar
```
+--------------------------------+
| [LOGO]          Masuk [Daftar] |  AppBar
+--------------------------------+
| (Crowdfunding pemulihan usaha) |
| Bantu usaha bangkit,           |  HeroSection
| lanjutkan kebaikan             |
| [ Jelajahi campaign ]          |
| [ Daftar gratis     ]          |
| [X foto campaign X]            |
+--------------------------------+
| TENTANG SUARA                  |  AboutSection
| - Donate  - Recover  - Continue|
+--------------------------------+
| [4 aktif] [4 lapis]            |  StatsGrid
| [6 tahap] [95%]                |
+--------------------------------+
| - Dana terbuka                 |  TrustList
| - Bukti tiap tahap             |
| - Izin PUB aktif               |
+--------------------------------+
| CAMPAIGN TERKINI  Lihat semua  |  CampaignCarousel
| [kartu][kartu][kar>  o . .     |
+--------------------------------+
| - Jelajahi Campaign            |  FeatureList
| - Donasi                       |
| - Impact Tracker               |
+--------------------------------+
| Siap bantu usaha bangkit?      |  CtaBanner
| [ Daftar gratis ] [ Masuk ]    |
+--------------------------------+
| footer                         |  Footer
+--------------------------------+
```
Simbol: `+----+` batas area, `[ Teks ]` tombol, `( Teks )` tab navigasi (tidak dipakai di layar ini), `- Teks` item daftar, `[X ... X]` gambar.

## Perilaku
- [Masuk] -> /login
- [Daftar], [Daftar gratis] -> /register
- [Jelajahi campaign], [Lihat semua] -> /campaign (US-04)
- Ketuk CampaignCard atau [Bantu ...] -> /campaign/:id (US-05)
- Ketuk Donasi atau Impact Tracker (tamu) -> sheet "Masuk dulu untuk berdonasi" -> /login
- Bisa dibuka tanpa login; Masuk, Daftar, dan CtaBanner hanya tampil untuk tamu
- Campaign: maksimal 3, hanya yang lolos 4 lapis verifikasi, urut terbaru, digeser ke samping

## State
- Empty: "Belum ada campaign aktif"
- Loading: skeleton 3 kartu
- Error: "Campaign belum bisa dimuat" + [Coba lagi]

## Data
CampaignCard: nama, lokasi, foto, dana terkumpul, target, sisa hari. Bagian lain teks tetap. Nama dan angka hanya ilustrasi.

## Tabel komponen
| Komponen | Isi | Aksi | Navigasi |
|---|---|---|---|
| AppBar | Logo, Masuk, Daftar | Ketuk | /login, /register |
| HeroSection | Judul, paragraf, 2 tombol, foto | Ketuk tombol | /campaign, /register |
| StepCard x3 | Donate, Recover, Continue | Tidak ada | - |
| StatTile x4 | Angka, label | Tidak ada | - |
| TrustItem x3 | Judul, penjelasan | Tidak ada | - |
| CampaignCard x3 | Foto, nama, progres, [Bantu] | Ketuk kartu atau tombol | /campaign/:id |
| FeatureCard x3 | Judul, penjelasan | Ketuk | /campaign atau sheet login |
| CtaBanner | Judul, 2 tombol | Ketuk | /register, /login |

## Flow
```mermaid
flowchart LR
  A[Landing Page] -->|Ketuk kartu atau Bantu| B[Detail Campaign US-05]
  A -->|Lihat semua, Jelajahi campaign| C[Jelajahi Campaign US-04]
  A -->|Masuk| D[Halaman Login]
  A -->|Daftar, Daftar gratis| E[Halaman Register]
  A -->|Donasi atau Impact Tracker, tamu| F{Sudah login?}
  F -- Tidak --> D
```

## Prompt ke Vibe Coder
```
Baca /docs/wireframe.md,
lalu buat layar Landing Page.
Ikuti urutan layout dan perilaku.
Pakai token di /docs/tokens.css.
Jangan menambah elemen lain.
```
