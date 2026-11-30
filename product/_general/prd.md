# PRD — SUARA: Platform Donation-Based Crowdfunding untuk Pemulihan UMKM Terdampak Bencana

| Atribut | Isi |
|---|---|
| Versi | 0.1 (Draft untuk review kelompok) |
| Tanggal | 22 Oktober 2026 |
| Penyusun | System Analyst, Kelompok 1 KIKID A |
| Sumber utama | Naskah buku *SUARA: Menyuarakan Kebaikan, Membangkitkan Usaha* (UTS, Karya Inovasi Keuangan Digital, Sekolah Vokasi UI) |
| Dokumen pendamping | `user-stories.md`, `business-rules.md`, `data-model.md`, `AGENTS.md`, `sprint-spec-pack.md`, `change-log.md` |
| Status | Draft. Poin bertanda **[ASUMSI]** dibuat oleh SA karena paper belum menetapkan; daftar lengkap ada di `change-log.md` |

> Konvensi: **[Paper X.Y]** = rujukan subbab/tabel pada naskah. **[ASUMSI]** = keputusan SA yang perlu dikonfirmasi tim. **[BT]** = belum terverifikasi menurut naskah.

---

## 1. Ringkasan Produk

SUARA adalah platform donation-based crowdfunding (aplikasi + web) yang dikelola yayasan berizin Pengumpulan Uang atau Barang (PUB). SUARA menghimpun donasi publik untuk **memulihkan usaha mikro dan kecil korban bencana** (warung, pedagang kecil, petani, nelayan) berupa **hibah modal sekali salur tanpa kewajiban pengembalian**. [Paper 4.1]

Pembeda SUARA bukan harga, tetapi **kepastian dampak pemulihan usaha**. Pembeda itu diwujudkan dalam tiga fitur unggulan:

1. **Impact Tracker** (termasuk Impact Update dan laporan akhir): donatur melihat perjalanan usaha dari "Terdampak" sampai "Pulih", dengan bukti di setiap tahap.
2. **Donor Level & Badge**: apresiasi simbolik berjenjang dari total akumulasi donasi (mulai Rp1), tanpa peringkat publik.
3. **Donasi Produktif (Siklus Dana SUARA)**: S&K disetujui sebelum membayar; 5% donasi terkumpul untuk operasional, 95% diterima utuh penerima dan dibagi setara 50% kebutuhan pribadi dan 50% dana usaha.

Dua fitur dasar (standar industri, bukan pembeda): **Campaign Pemulihan Usaha** dan **One-Tap Donation** (QRIS/e-wallet). [Paper Tabel 4.1]

Tagline: *"Bantu usaha bangkit, Lanjutkan kebaikan."*

## 2. Masalah yang Diselesaikan

| # | Masalah | Bukti dari paper |
|---|---|---|
| P1 | Bencana menghentikan sumber penghidupan UMKM; bantuan darurat bersifat konsumtif dan pinjaman menambah beban cicilan | BNPB: 3.233 kejadian bencana 2025 (sementara); banjir dan longsor Sumatera akhir 2025 berdampak pada ±2,3 juta UMKM [Abstrak, 4.1] |
| P2 | Donatur ragu karena takut dana disalahgunakan dan tidak tahu hasilnya | Survei n=71: 70,4% takut disalahgunakan; 69,0% khawatir penipuan; 66,2% pernah berdonasi tanpa tahu hasil; 32,4% ragu karena biaya tidak jelas [4.3.2, 6.3.1] |
| P3 | Donatur menilai bukti dan kejelasan, bukan murahnya biaya atau hadiah | Penentu donasi: laporan penggunaan dana jelas 73,2%, lembaga tepercaya 67,6%, kemudahan bayar 32,4%, biaya kecil 11,3%, penghargaan 7,0% [4.3.2] |
| P4 | Kepercayaan publik terhadap filantropi menurun | Temuan PPATK 2022: 176 lembaga filantropi diduga menyelewengkan dana; pencabutan izin PUB Yayasan ACT (potongan ±13,7%) [3.3.2, 3.3.6] |
| P5 | Belum ada regulasi khusus platform donasi digital; izin PUB berjangka pendek (3+1 bulan) | Kajian 12 isu kesenjangan regulasi [3.3.7, Tabel 3.4] |

## 3. Tujuan dan Ukuran Keberhasilan

### 3.1 Tujuan Produk [Paper 7.1.1]

1. Memberi pelaku usaha mikro terdampak modal pemulihan tanpa beban utang.
2. Menyediakan saluran donasi yang transparan, terarah, dan akuntabel.
3. Mengubah donasi dari reaktif/sekali waktu menjadi berkelanjutan.
4. Menjalankan Siklus Dana yang transparan sejak awal lewat S&K.
5. Mendukung SDGs 1.5, 8.3, 8.10, 10.2, 11.5, 13.1, 17.17.

### 3.2 Target Program (dari paper, Tahun 1 pilot) [Paper Tabel 7.8]

| Indikator | Tahun 1 | Tahun 3 | Tahun 5 |
|---|---|---|---|
| Donatur aktif | 25.000 | 120.000 | 300.000 |
| Usaha penerima per tahun | 390 | 2.490 | 8.070 |
| Tingkat donasi ulang (≥2x/tahun) | 40% | 50% | 60% |
| Frekuensi donasi rata-rata/donatur/tahun | 2,2 | 3,0 | 4,0 |
| Usaha beroperasi kembali ≤3 bulan | 70% | 75% | 80% |
| Campaign wilayah banjir dengan komponen mitigasi | 60% | 70% | 80% |
| Rasio biaya operasional dari donasi terkumpul | 5% | 5% | 5% |
| Waktu verifikasi campaign; penyaluran dana usaha | ≤7 hari; ≤3 hari kerja | ≤5 hari; ≤3 hari kerja | ≤3 hari; ≤2 hari kerja |
| Waktu respons layanan bantuan | ≤24 jam | ≤12 jam | ≤6 jam |

### 3.3 Kriteria Keberhasilan MVP **[ASUMSI — usulan SA]**

MVP adalah alat membuktikan model, bukan mengejar skala. Kriteria rilis pilot:

| ID | Kriteria | Cara ukur |
|---|---|---|
| MVP-K1 | 100% donasi berstatus *settled* teralokasi 5% / 47,5% / 47,5% tanpa selisih rupiah terhadap ledger | Rekonsiliasi otomatis harian; 0 selisih |
| MVP-K2 | 100% campaign tayang memiliki catatan lulus Lapis 1–4 dan SK PUB aktif | Query audit |
| MVP-K3 | 100% perubahan status Impact Tracker memiliki ≥1 bukti | Constraint basis data + uji |
| MVP-K4 | Donatur dapat menyelesaikan alur Pilih → Setujui S&K → Bayar ≤ 90 detik (di sandbox) | Uji usability 5 pengguna |
| MVP-K5 | ≥80% donatur uji memahami pembagian dana setelah melihat simulasi (kuis 1 pertanyaan) | Uji usability; selaras temuan 67,6% menilai rincian pembagian penting |
| MVP-K6 | 0 temuan *critical/high* pada uji keamanan dasar sebelum pilot | Hasil pentest/checklist |

## 4. Pemangku Kepentingan dan Persona

| Peran | Siapa | Kebutuhan utama | Sumber |
|---|---|---|---|
| **Donatur** | Gen Z dan milenial 17–44 th (94,4% responden), pekerja (42,3%) dan mahasiswa (33,8%), mayoritas di Jawa (91,5%), terbiasa QRIS | Tahu uang dipakai untuk apa, bukti hasil, mudah membayar | 4.3.2, Tabel 6.4 |
| **Penerima manfaat** | Pelaku usaha mikro terdampak (PP 7/2021 Ps. 35); prioritas Aceh, Sumut, Sumbar | Modal pemulihan tanpa utang, pendampingan; literasi digital terbatas | 4.1, Tabel 6.4 |
| **Relawan** | Mitra lapangan (komunitas/LSM) | Alat sederhana untuk mendata, menyusun kebutuhan, mengunggah bukti | 4.1.3, 7.1 |
| **Verifikator SUARA** | Staf yayasan | Antrean telaah yang jelas, kewajaran kebutuhan dan harga | 4.1.2 |
| **Admin/Finance** | Staf yayasan | Penyaluran terkontrol, rekonsiliasi, laporan | 4.1.1, 7.3.6 |
| **Perangkat desa/kelurahan** | Kades/lurah | Memberi surat keterangan penerima terdampak | 4.1.2 |
| **BPBD/BNPB** | Pemerintah | Sumber data kejadian; penerima salinan izin PUB | 3.3.3, 6.4 |
| **Kemensos** | Regulator | Pemberi izin PUB; penerima laporan | 3.3.2 |
| **PJP berizin BI** | Mitra pembayaran | Memproses QRIS/e-wallet/VA | 3.3.4, 7.1 |
| **Mitra CSR** | Korporasi | Matching fund; laporan dampak terstruktur | 6.4 |
| **Auditor** | Akuntan publik/internal | Jejak audit utuh | Permensos 8/2021 Ps. 25 |

Persona ilustratif (dari paper): **Bu Siti**, pemilik warung di Aceh Tamiang (penerima); donatur Gen Z yang berdonasi nominal kecil via QRIS. [Paper 4.1.3]

## 5. Scope MVP

### 5.1 Cara Menentukan Scope

Paper menggambarkan visi lima tahun (pilot sampai ekspansi nasional, CSR, voucher, iklan). Untuk MVP, setiap fitur diuji dengan empat saringan:

1. **Hipotesis inti**: apakah tanpa fitur ini kita tidak bisa menguji bahwa *"S&K di muka + bukti pemulihan per tahap"* membuat donatur percaya dan berdonasi?
2. **Wajib hukum**: apakah ada kewajiban PUB, PDP, KYC, atau pelaporan yang tidak boleh ditunda?
3. **Integritas dana**: apakah fitur ini melindungi dana publik dari fiktif/salah sasaran/salah hitung?
4. **Kelayakan**: dapat dibangun dalam ±5 sprint (lihat `sprint-spec-pack.md`).

Fitur yang tidak lolos saringan 1–3 ditunda. Segmentasi MVP mengikuti fase pilot paper: **Aceh, Sumatera Utara, Sumatera Barat** untuk penerima; **donatur Gen Z/milenial di Jawa**. [Paper 7.5.1, 7.5.4]

### 5.2 Ringkasan MoSCoW

| Prioritas | Fitur (FR) | Alasan |
|---|---|---|
| **Must** | Akun & RBAC, campaign (daftar/detail), input data & rincian kebutuhan setara, target otomatis, cek ganda penerima, verifikasi 5 lapis, gerbang publikasi, S&K + persetujuan, simulasi pembagian, pembayaran via PJP, mesin alokasi + ledger, e-KYC ≥Rp5 jt, penyaluran, Impact Tracker + Impact Update + laporan akhir, Donor Level & Badge, penutupan/pengalihan/refund, izin PUB, laporan kepatuhan, impor data BPBD, audit log | Saringan 1–3 |
| **Should** | Impact History, ajakan dukung campaign lain, monitoring transaksi tidak wajar (otomatis), dasbor transparansi publik, bantuan donatur, mode offline relawan | Memperkuat retensi dan kepercayaan; dapat disusul cepat setelah inti stabil |
| **Could** | Bagikan level/badge ke sosmed, ekspor tanda terima untuk pajak, matching fund CSR (proses manual di luar sistem) | Bernilai namun tidak menguji hipotesis inti |
| **Won't (MVP)** | Voucher mitra, iklan, portal CSR mandiri, donasi lintas negara, donasi rutin/langganan, integrasi otomatis API BPBD, pinjaman/bagi hasil, laporan dampak tahunan publik | Lihat 5.3 |

### 5.3 Di Luar Scope MVP (beserta alasan)

| Fitur | Alasan ditunda | Fase |
|---|---|---|
| Voucher mitra untuk level ≥ Change Maker | Menimbulkan risiko terhadap prinsip sukarela PUB (Permensos 8/2021 Ps. 2); tafsiran bahwa pendapatan voucher tidak dihitung biaya PUB masih **[A]** dan akan dikonfirmasi ke Kemensos saat izin diajukan [Paper 6.4]. Survei: apresiasi hanya 7,0% penentu donasi | Pasca-pilot |
| Iklan di beranda/profil donatur | Sama seperti di atas; butuh pemisahan kas PT dan yayasan | Pasca-pilot |
| Portal CSR / matching fund otomatis | Di MVP matching fund dicatat manual sebagai donasi korporasi oleh Admin | Tahun 2 |
| Donasi lintas negara | Perlu penyaringan negara berisiko tinggi (isu 11 Tabel 3.4); MVP hanya rupiah, pengguna WNI **[ASUMSI]** | Pasca-pilot |
| Donasi rutin/langganan | Survei menunjukkan kebiasaan rutin belum jadi keyakinan mayoritas (63,4%) dan bukan hipotesis inti; saran paper: penyedia pembayaran memperluas donasi rutin [8.2.2] | Tahun 2 |
| Integrasi API BPBD | Paper hanya menyebut "data BPBD"; kesiapan API tidak diketahui. MVP memakai impor CSV | Pasca-pilot |
| Pinjaman atau bagi hasil | Wajib berizin OJK [3.3.6]; bertentangan dengan konsep hibah tanpa pengembalian | Tidak direncanakan |
| Manfaat level selain badge dan Impact History (ringkasan dampak triwulanan, undangan temu daring dengan penerima, nama di laporan dampak tahunan, sertifikat digital) | Tidak menguji hipotesis inti; apresiasi hanya 7,0% penentu donasi; sebagian butuh operasi manual (D-04 di `change-log.md`) | Pasca-pilot |
| Peringkat publik antardonatur, tampil nominal donasi | **Dilarang** oleh desain (BR-43), bukan sekadar ditunda | — |

### 5.4 Batas Wilayah dan Volume MVP **[ASUMSI]**

Pilot 1 siklus izin PUB (3+1 bulan), 3 provinsi prioritas, target uji ±20–50 campaign nyata/sandbox. Volume sasaran tahun 1 (390 usaha, 25.000 donatur) adalah **target program**, bukan beban rancangan MVP; arsitektur harus mampu tumbuh ke angka itu tanpa perubahan model data.

## 6. Kebutuhan Fungsional

Prioritas: M = Must, S = Should, C = Could, W = Won't (MVP). Detail kriteria penerimaan ada di `user-stories.md`.

| ID | Kebutuhan | Prio | Sumber paper | Story |
|---|---|---|---|---|
| FR-01 | Donatur dapat mendaftar dan masuk (email/nomor ponsel) **[ASUMSI: donasi mensyaratkan akun agar level, riwayat, dan Impact Update dapat berjalan]** | M | 7.3.2 | US-01 |
| FR-02 | Persetujuan pemrosesan data pribadi eksplisit, akses/hapus data sesuai UU PDP | M | 3.3.5, 7.3.6 | US-02 |
| FR-03 | Akun staf dengan kontrol akses berbasis peran (donor, relawan, verifikator, admin, finance, auditor) | M | 7.3.6 | US-03 |
| FR-04 | Daftar campaign dengan filter wilayah, jenis usaha, status, dan urutan | M | Tabel 4.1 | US-04 |
| FR-05 | Detail campaign: profil penerima, dampak bencana, rincian kebutuhan (usaha vs rumah tangga), target, progres, SK PUB aktif, relawan verifikator, ringkasan tracker | M | 4.1, 7.3.5 | US-05 |
| FR-06 | Relawan mengidentifikasi usaha terdampak, mengisi data, dan mengunggah dokumentasi kondisi awal | M | 4.1 tahap 2–3 | US-06 |
| FR-07 | Rincian kebutuhan dua bagian setara (usaha = rumah tangga) dan target otomatis `(usaha+RT) ÷ 0,95` | M | 4.1.1 | US-07 |
| FR-08 | Cek penerima ganda: satu penerima didanai satu kali | M | 7.3.3, 3.3.7 | US-08 |
| FR-09 | Verifikasi Lapis 1: pencocokan lokasi dengan data BPBD, deteksi foto/rekening berulang | M | 4.1.2 | US-09 |
| FR-10 | Verifikasi Lapis 2: verifikasi lapangan relawan | M | 4.1.2 | US-10 |
| FR-11 | Verifikasi Lapis 3: surat keterangan/konfirmasi perangkat desa/kelurahan | M | 4.1.2, 6.4 | US-11 |
| FR-12 | Verifikasi Lapis 4: telaah verifikator atas kewajaran kebutuhan dan harga | M | 4.1.2 | US-12 |
| FR-13 | Gerbang publikasi: campaign tayang hanya bila Lapis 1–4 lulus dan izin PUB aktif | M | 4.1.2, 3.3.2 | US-13 |
| FR-14 | S&K Siklus Dana berversi; persetujuan eksplisit wajib sebelum membayar; bukti persetujuan tersimpan | M | 4.1.1 | US-14, US-37 |
| FR-15 | Simulasi pembagian donasi (contoh Rp100.000) sebelum membayar | M | 7.3.5, 7.5.5 | US-15 |
| FR-16 | Pembayaran via PJP berizin (QRIS, e-wallet, virtual account) dan tanda terima elektronik | M | 7.1, 3.3.4 | US-16 |
| FR-17 | Mesin alokasi dana: 5% operasional, 95% hak penerima, 50/50; ledger append-only | M | 4.1.1, Tabel 4.2 | US-17 |
| FR-18 | e-KYC untuk donasi mulai Rp5 juta; simpan dokumen ≥5 tahun | M | 3.3.6, Tabel 3.3 | US-18 |
| FR-19 | Pemantauan transaksi tidak wajar (aturan otomatis + antrean tinjauan) | S | 3.3.6 | US-19 |
| FR-20 | Penyaluran dana usaha: bayar langsung ke pemasok atau ke penerima dengan nota via relawan | M | 4.1.1, 4.1.3 | US-20 |
| FR-21 | Penyaluran dana kebutuhan pribadi: transfer ke rekening penerima | M | 4.1.3 | US-21 |
| FR-22 | Impact Tracker 6 status (Terdampak, Terverifikasi, Dana tersalurkan, Mulai beroperasi, Pulih, Selesai), bukti wajib per status | M | 7.3.1, Tabel 7.1 | US-22, US-23 |
| FR-23 | Impact Update: notifikasi hanya untuk perubahan status bermakna | M | 7.3.1 | US-24 |
| FR-24 | Laporan akhir dampak: realisasi 50% pribadi dan 50% usaha | M | 4.1, Tabel 7.1 | US-25 |
| FR-25 | Donor Level (6 jenjang) & Badge dari total akumulasi donasi; bilah kemajuan; tanpa peringkat/nominal publik | M | 7.3.2, Tabel 7.2–7.3 | US-26 |
| FR-26 | Impact History pribadi donatur | S | Tabel 4.1, 7.3.2 | US-27 |
| FR-27 | Ajakan mendukung campaign lain (tahap *Lanjutkan*) | S | 7.3 | US-28 |
| FR-28 | Bagikan level/badge ke media sosial (hanya level) | C | 7.3.2 | US-29 |
| FR-29 | Siklus penutupan: auto-close saat target tercapai, pengalihan/refund, keep-it-all bila 30 hari tak tercapai, perpanjangan 14 hari sekali, penanganan campaign gagal/fiktif | M | Tabel 4.2 | US-30, US-31, US-32 |
| FR-30 | Manajemen izin PUB (SK, masa berlaku, pengingat), pencatatan pengiriman salinan izin ke BPBD | M | 3.3.2–3.3.3, 6.4 | US-33 |
| FR-31 | Laporan kepatuhan: triwulanan, ≤30 hari setelah penyaluran, penanda audit akuntan publik bila hasil > Rp500 juta | M | Tabel 3.3 | US-34 |
| FR-32 | Impor data kejadian bencana BPBD (CSV) | M | 4.1 tahap 1 | US-35 |
| FR-33 | Audit log tahan manipulasi atas aksi sensitif | M | 7.3.6 | US-36 |
| FR-34 | Dasbor transparansi publik | S | Tabel 3.3 | US-38 |
| FR-35 | Layanan bantuan donatur (SLA respons ≤24 jam) | S | Tabel 7.8 | US-39 |
| FR-36 | Matching fund CSR | C | 6.4 | US-40 |
| FR-37 | Voucher mitra level ≥ Change Maker | W | 7.3.2, 6.4 | US-41 |
| FR-38 | Iklan/kerja sama promosi | W | 6.4 | US-42 |

## 7. Kebutuhan Non-Fungsional

| ID | Kategori | Kebutuhan | Dasar |
|---|---|---|---|
| NFR-01 | Keamanan | Enkripsi data saat transit dan tersimpan; kontrol akses berbasis peran; pencadangan data; uji penetrasi berkala | Paper 7.3.6 |
| NFR-02 | Keamanan | SUARA **tidak menyimpan data kartu**; seluruh transaksi lewat PJP berizin | Paper 7.3.6 |
| NFR-03 | Privasi | Minimisasi data; dokumen identitas penerima hanya dapat diakses verifikator berwenang dan dihapus setelah masa retensi | Paper 7.3.6, 3.3.5 |
| NFR-04 | Privasi | Tampilan publik penerima dibatasi pada info pemulihan yang disetujui penerima | Paper 3.3.5 |
| NFR-05 | Privasi | Prosedur insiden: notifikasi kegagalan pelindungan data ≤3×24 jam | UU PDP Ps. 46 |
| NFR-06 | Kepatuhan | PP 33/2026 berlaku 16 Januari 2027; sistem pilot harus siap sebelum tanggal itu | Paper 3.3.5, 3.3.7 |
| NFR-07 | Auditabilitas | Ledger dana append-only; audit log berantai hash; setiap rupiah dapat ditelusuri dari donasi sampai penyaluran | Paper 7.3.6 |
| NFR-08 | Integritas | Seluruh nilai uang disimpan sebagai bilangan bulat rupiah (tanpa floating point) | **[ASUMSI SA]** |
| NFR-09 | Infrastruktur | Cloud berstandar ISO/IEC 27001 | Paper 7.3.6 |
| NFR-10 | Kinerja | Halaman campaign dimuat ≤3 detik pada 4G umum; pembayaran tidak memblokir UI | **[ASUMSI]** |
| NFR-11 | Ketersediaan | ≥99,5% pada jam puncak setelah bencana besar; kapasitas lonjakan trafik | **[ASUMSI]**; risiko "momentum bencana" Paper 7.5.5 |
| NFR-12 | Kegunaan | Aplikasi relawan sederhana, bahasa Indonesia, tahan koneksi buruk (antrian unggah/offline) | Paper Tabel 6.4: literasi digital penerima terbatas; **[ASUMSI]** teknis |
| NFR-13 | Kegunaan | Penjelasan biaya disajikan visual sebelum donasi | Paper 6.3.1 (32,4% tidak tahu batas wajar) |
| NFR-14 | Aksesibilitas | Mengikuti WCAG 2.1 AA untuk halaman donatur | **[ASUMSI]** |
| NFR-15 | Retensi | Dokumen KYC donatur ≥5 tahun; retensi dokumen identitas penerima ditetapkan tim hukum | Perpres 18/2017 Ps. 5 dan 10; sisanya **[ASUMSI]** |
| NFR-16 | Observabilitas | Log terstruktur, pemantauan error, alarm rekonsiliasi dana | **[ASUMSI]** |
| NFR-17 | Pembayaran | Idempoten terhadap callback ganda dari PJP; rekonsiliasi harian dengan laporan PJP | **[ASUMSI SA]** |

## 8. Jejak Penerjemahan: Paper → Kebutuhan

| Bagian paper | Isi kunci | Diterjemahkan menjadi |
|---|---|---|
| 1.2, Tabel 1.1 | Masalah keuangan era digital & respons SUARA | Tujuan produk, FR-14–FR-17 |
| 3.3.2 Pengumpulan sumbangan | Izin PUB 3+1 bulan, biaya ≤10%, laporan ≤30 hari, audit > Rp500 jt | FR-29–FR-31, BR-01, BR-48–BR-50 |
| 3.3.3 Kebencanaan | Koordinasi BPBD, salinan izin | FR-09, FR-30, FR-32 |
| 3.3.4 Sistem pembayaran | SUARA = merchant, PJP berizin, MDR 0% | FR-16, BR-29–BR-30 |
| 3.3.5 Data & transaksi elektronik | PDP, PSE, notifikasi 3×24 jam | FR-02, NFR-03–NFR-06, BR-51–BR-52 |
| 3.3.6 ITSK dan APU | KYC ≥ Rp5 jt, simpan 5 tahun | FR-18, FR-19, BR-31–BR-32 |
| 3.3.7 Kesenjangan regulasi | 12 isu → self-regulation | Hampir seluruh BR; matriks di `business-rules.md` §10 |
| 4.1 Deskripsi produk | 8 tahap alur kerja; 2 fase | Alur utama di `data-model.md` §4 (user flow); FR-06–FR-24 |
| 4.1.1 Siklus Dana | 5/95, 50/50, rumus target, keep-it-all | FR-07, FR-17, FR-29; BR-01–BR-17 |
| 4.1.2 Verifikasi berlapis | 5 lapis, SLA 7 hari | FR-09–FR-13; BR-22–BR-26 |
| 4.1.3 Ilustrasi Bu Siti | Contoh angka | Data uji penerimaan (`business-rules.md` §11) |
| 4.3.2 Survei | Pain/gain donatur | Prioritas fitur, MVP-K5, NFR-13 |
| 6.3 VPC & Segmen | Segmen penerima dan donatur | Persona (bagian 4) |
| 6.4 BMC | Mitra, aktivitas, pendanaan, 6 pagar pengaman | Scope Won't (voucher, iklan); BR-44–BR-45, BR-55 |
| 7.3.1 Impact Tracker | 6 status + bukti | FR-22–FR-24; BR-35–BR-40 |
| 7.3.2 Donor Level | 6 level, aturan voucher | FR-25–FR-28; BR-41–BR-47 |
| 7.3.5 Rancangan tampilan | 3 layar (campaign, tracker, profil) | Acuan desain Sprint 0 |
| 7.3.6 Arsitektur & keamanan | 3 lapis, enkripsi, audit | NFR-01–NFR-09 |
| 7.5.4 Peta jalan & KPI | Pilot → nasional | Bagian 3.2, 5.4 |
| 7.5.5 Risiko | 8 risiko | Bagian 10 |

## 9. Asumsi, Batasan, dan Dependensi

**Batasan hukum/organisasi (dari paper)**
- Penyelenggara adalah **yayasan berizin PUB** (UU 9/1961; Permensos 8/2021 jo. 8/2024). Tanpa izin aktif, tidak boleh menghimpun donasi. [3.3.2]
- SUARA berposisi sebagai **merchant** pada PJP berizin BI, bukan penyelenggara sistem pembayaran. [3.3.4]
- Model dua entitas: yayasan (dana donasi) dan PT pengelola teknologi (kas operasional terpisah). [6.4]
- Hanya hibah satu kali; **tidak ada pinjaman, bunga, potongan dari penerima**. [BR-55]

**Asumsi teknis/produk (SA)** — tercantum juga di `change-log.md`
- A-01: Donasi mensyaratkan akun donatur terdaftar.
- A-02: Rupiah saja; donatur WNI.
- A-03: Pembulatan target ke atas kelipatan Rp100.000 (menyesuaikan contoh Rp21,1 juta).
- A-04: Integrasi PJP di MVP memakai lingkungan sandbox hingga izin PUB dan kontrak PJP selesai.
- A-05: Data BPBD diimpor manual (CSV).
- A-06: Stack teknologi diusulkan di `AGENTS.md` (paper tidak menetapkan).
- A-07: Aturan pembulatan alokasi dana (BR-05).
- A-08: Pemisahan tugas (maker-checker) pada verifikasi dan penyaluran (BR-26).

**Dependensi eksternal**
- Izin PUB Kemensos (proses ≤14 hari menurut Permensos 8/2024, **[V-S]**); pendaftaran PSE via OSS; kontrak PJP; kemitraan BPBD dan relawan di wilayah pilot.
- Pada tahap awal sebagian data masih sekunder: wawancara pelaku usaha terdampak belum dilakukan (paper 8.2.3), sehingga alur penerima di MVP perlu diuji lapangan.

## 10. Risiko Produk

Dikutip dari paper 7.5.5, ditambah implikasi bagi sistem.

| Risiko | Tingkat | Mitigasi di sistem |
|---|---|---|
| Campaign fiktif/penerima salah sasaran | Tinggi | FR-09–FR-13 (verifikasi 5 lapis), FR-08 |
| Kebocoran data pribadi | Tinggi | NFR-01, NFR-03, NFR-05 |
| Ketergantungan pada CSR | Tinggi | Di luar sistem MVP; KPI porsi mitra terbesar di dasbor admin (Could) |
| Penyalahgunaan dana oleh penerima | Sedang | FR-20 (bayar ke pemasok/nota), FR-22 |
| Campaign tidak mencapai target | Sedang | FR-29 (keep-it-all, prioritas pos, perpanjangan) |
| Ketergantungan pada momentum bencana | Sedang | FR-27, FR-25 |
| Kesalahpahaman pembagian dana | Sedang | FR-15 (simulasi) |
| Perubahan regulasi | Rendah–sedang | Parameter S&K dan aturan sebagai konfigurasi, bukan hard-code (lihat `AGENTS.md`) |
| **Izin PUB lapse di tengah campaign (risiko tambahan SA)** | Tinggi | FR-13, FR-30: blokir publikasi dan pengingat perpanjangan |
| **Selisih alokasi akibat pembulatan/callback ganda (risiko tambahan SA)** | Sedang | NFR-08, NFR-17, MVP-K1 |

## 11. Pertanyaan Terbuka untuk Tim

| ID | Pertanyaan | Dampak | Usulan SA |
|---|---|---|---|
| OQ-01 | Berapa nominal donasi minimum? Paper hanya menyebut "dapat dimulai dari nominal kecil" dan level dari Rp1 | Validasi donasi, biaya PJP | Konfigurasi `min_donation_amount`, default Rp1.000 mengikuti batas PJP |
| OQ-02 | Ambang e-KYC Rp5 juta berlaku **per transaksi** atau **akumulasi per donatur**? Perpres 18/2017 Ps. 3(2) menyebut "bernilai paling sedikit Rp5.000.000" | Desain KYC | Per transaksi **dan** akumulasi 24 jam sebagai kontrol tambahan; konfirmasi ke pihak hukum |
| OQ-03 | Setelah refund, apakah akumulasi level donatur berkurang? | Konsistensi level | Ya, akumulasi memakai donasi *settled* bersih refund |
| OQ-04 | Bolehkah donatur menyembunyikan nama di halaman campaign? | Privasi vs. kepercayaan | Ya, opsi "anonim" per donasi |
| OQ-05 | Makna "opsi menolak dan refund 14 hari": donatur punya 14 hari untuk menolak pengalihan, atau refund diproses dalam 14 hari? | Alur pengalihan | Donatur punya 14 hari menolak; jika tidak menolak, pengalihan final |
| OQ-06 | Batas wajar frekuensi Impact Update per campaign? | Risiko "follow-up agresif" | Maks. 1 notifikasi per perubahan status; tak ada pengingat promosi |
| OQ-07 | Retensi dokumen identitas penerima | UU PDP | Tim hukum menetapkan; default 5 tahun mengikuti KYC |
| OQ-08 | Siapa yang memegang rekening penampungan dan menyetujui penyaluran (maker-checker)? | Kontrol internal | Dua orang: Finance menyiapkan, Admin menyetujui |
| OQ-09 | Apakah status MVP berupa aplikasi berfungsi penuh atau prototipe klik (FigJam/Figma) untuk tugas kuliah? | Seluruh rencana sprint | Dokumen ditulis agar bisa dipakai untuk keduanya; sprint dapat dipangkas |
| OQ-10 | Kelebihan dana usaha akibat pembulatan target ke atas (contoh Rp22.500 pada kasus Bu Siti) dialokasikan ke mana? | Akurasi laporan akhir | Ditambahkan ke pos "ke penerima" berprioritas terendah yang belum penuh dan dicatat di laporan akhir (BR-05d) |

## 12. Glosarium

| Istilah | Arti |
|---|---|
| PUB | Pengumpulan Uang atau Barang; rezim izin Kemensos |
| Campaign | Satu penggalangan dana untuk satu usaha penerima |
| Siklus Dana | Aturan 5% operasional, 95% hak penerima, dibagi 50% pribadi dan 50% dana usaha |
| Dana usaha / Dana pribadi | Porsi 50% untuk modal usaha / 50% untuk kebutuhan rumah tangga |
| Keep-it-all | Dana tetap disalurkan walau target tak tercapai |
| Impact Tracker | Linimasa status pemulihan usaha dengan bukti |
| Impact Update | Notifikasi ke donatur saat status bermakna berubah |
| PJP | Penyedia Jasa Pembayaran berizin Bank Indonesia |
| BPBD / BNPB | Badan Penanggulangan Bencana Daerah / Nasional |
| PSE | Penyelenggara Sistem Elektronik |
| e-KYC | Pengenalan identitas elektronik donatur/penerima |
