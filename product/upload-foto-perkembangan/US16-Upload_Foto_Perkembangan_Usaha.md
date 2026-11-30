## US-R02 — Upload Foto Perkembangan Usaha (Penerima Manfaat)

**Pengguna:** Penerima manfaat (pemilik usaha) · **Pendamping:** Relawan · **Peninjau:** Relawan / Admin SUARA
**Kode:** mendukung FR-18 (Status Tracker), FR-20 (Impact Update), dan FR-22 (Galeri Dokumentasi) · **Usulan kode: FR-22A**
**Prioritas:** Post-MVP (mengikuti Impact Tracker)
**Permintaan dari:** Dosen
**Terhubung dengan:** KYC Penerima Manfaat, Impact Tracker (sisi donatur), Logout Penerima Manfaat

**User Story:** Sebagai penerima manfaat, saya ingin mengunggah foto perkembangan usaha saya, agar donatur dapat melihat usaha saya kembali berjalan dan perkembangan pemulihan saya tercatat di Impact Tracker.

**Dasar dari naskah:**
- Setiap status Impact Tracker harus **dibuktikan**; status *Mulai beroperasi* dibuktikan dengan **foto usaha beroperasi**, status *Pulih* dengan pernyataan dan perkembangan omzet (Tabel 7.1).
- Setiap tahap dilengkapi dokumentasi dan **tanggal pembaruan** (Subbab 7.3.1).
- Perubahan status penting dikirim ke donatur sebagai **Impact Update**.
- Penerima memiliki literasi digital terbatas dan **didampingi relawan**; relawan dapat mengunggah atas nama penerima (Subbab 4.1, Tabel 7.4).
- Foto orang hanya tampil dengan persetujuan penerima dan data yang tampil publik dibatasi (Subbab 3.3).

**Acceptance Criteria:**

*Akses*
1. Penerima masuk ke Dashboard Penerima lebih dahulu (memakai OTP).
2. Menu "Tambah Update Perkembangan" hanya aktif jika status KYC **Terverifikasi** dan dana campaign **sudah tersalurkan** **[Usulan]**. Jika belum, menu nonaktif dan tampil pesan alasannya.
3. Penerima memilih campaign/usaha yang akan diperbarui (jika punya lebih dari satu).

*Unggah Foto*
4. Penerima memilih **jenis update**: Usaha mulai beroperasi, Perkembangan usaha, atau Usaha pulih.
5. Penerima dapat mengambil foto langsung dengan kamera atau memilih dari galeri.
6. Maksimal **5 foto** per update, dengan format JPG atau PNG dan ukuran maksimal per foto yang ditetapkan tim (usulan: 5 MB).
7. Keterangan foto **wajib diisi** (misalnya "Warung kembali buka dan rak sudah terpasang").
8. **Tanggal pembaruan** tercatat otomatis oleh sistem saat unggahan dikirim; penerima dapat mengisi tanggal pengambilan foto (opsional).
9. Jika ada orang pada foto, penerima wajib mencentang pernyataan **bahwa orang tersebut mengizinkan fotonya ditampilkan**. Foto yang menampilkan anak di bawah umur tidak ditampilkan dengan wajah yang bisa dikenali.
10. Jika format/ukuran tidak sesuai atau keterangan kosong, tampil pesan error per kolom dan update tidak dapat dikirim.

*Pengiriman*
11. Setelah dikirim, status update menjadi **Menunggu tinjauan** dan penerima menerima notifikasi bahwa update diterima.
12. Jika pengiriman gagal (misalnya jaringan lemah), update **tersimpan sebagai draf** dan dapat dikirim ulang tanpa mengisi ulang.

*Tinjauan*
13. **Relawan atau admin SUARA** meninjau foto sebelum tampil ke donatur **[Usulan]**.
14. Jika **disetujui**: foto tampil di Impact Tracker beserta tanggal dan keterangan, status update menjadi **Ditampilkan**, dan **Impact Update** dikirim ke donatur.
15. Jika **perlu diperbaiki**: penerima menerima notifikasi beserta alasan yang jelas dan dapat mengunggah ulang.

*Riwayat dan Pendampingan*
16. Penerima dapat melihat **riwayat update** beserta statusnya: Menunggu tinjauan, Ditampilkan, atau Perlu diperbaiki.
17. **Relawan dapat mengunggah foto atas nama penerima** melalui aplikasi relawan, dan unggahan tersebut tercatat dengan nama relawan pengunggah.

*Privasi dan Keamanan*
18. Foto hanya tampil di Impact Tracker campaign terkait. Dokumen identitas dan data KYC tidak pernah ikut tampil.
19. Penerima hanya dapat melihat dan mengubah update miliknya sendiri.

```mermaid
flowchart TD
    A([Mulai]) --> B[Penerima masuk ke Dashboard Penerima]
    B --> C{KYC Terverifikasi dan<br/>dana sudah tersalurkan?}
    C -->|Tidak| D[Menu Update Perkembangan nonaktif<br/>Tampil pesan alasan]
    D --> Z1([Selesai])
    C -->|Ya| E[Pilih campaign / usaha]
    E --> F[Klik Tambah Update Perkembangan]
    F --> G[Pilih jenis update<br/>Usaha mulai beroperasi, Perkembangan usaha, Usaha pulih]
    G --> H[Ambil foto dengan kamera atau pilih dari galeri<br/>maks. 5 foto]
    H --> I[Isi keterangan foto<br/>Centang izin jika ada orang pada foto]
    I --> J{Foto dan data valid?}
    J -->|Tidak| K[Pesan error per kolom<br/>Format, ukuran, keterangan kosong]
    K --> H
    J -->|Ya| L[Kirim update]
    L --> M{Pengiriman berhasil?}
    M -->|Tidak| N[Simpan sebagai draf<br/>Kirim ulang]
    N --> L
    M -->|Ya| O[Status: Menunggu tinjauan<br/>Notifikasi update diterima]
    O --> P[Relawan / admin meninjau foto]
    P --> Q{Hasil tinjauan}
    Q -->|Disetujui| R[Foto tampil di Impact Tracker<br/>dengan tanggal dan keterangan<br/>Impact Update dikirim ke donatur]
    Q -->|Perlu diperbaiki| S[Notifikasi + alasan]
    S --> H
    R --> T[Penerima melihat riwayat update<br/>Status: Ditampilkan]
    T --> Z2([Selesai])

    classDef proc fill:#E3F2FD,stroke:#1565C0,color:#0D2A5C;
    classDef dec fill:#FFF3C4,stroke:#C9A100,color:#5C4600;
    classDef spec fill:#EDE3FB,stroke:#7E57C2,color:#3B1F7A,stroke-dasharray:5 3;
    classDef alt fill:#FDE3E6,stroke:#D32F2F,color:#7A1020;
    classDef done fill:#DFF5E3,stroke:#2E7D32,color:#124D1E;
    class B,E,F,G,H,I,L,O,T proc;
    class C,J,M,Q dec;
    class P,R spec;
    class D,K,N,S alt;
    class A,Z1,Z2 done;
```

**Pertanyaan terbuka (perlu konfirmasi dosen/tim):**
1. Apakah foto perlu ditinjau relawan/admin sebelum tampil (usulan: ya), atau langsung tampil?
2. Apakah penerima boleh mengunggah foto sebelum dana tersalurkan (misalnya kondisi usaha setelah bencana), atau hanya sesudahnya?
3. Berapa batas ukuran foto dan jumlah update per bulan?
4. Apakah nota pembelian diunggah lewat fitur yang sama, atau fitur terpisah?
5. Siapa yang mengunggah pada praktiknya: penerima sendiri, atau selalu relawan?
6. Apakah foto yang sudah ditampilkan boleh dihapus/ditarik oleh penerima?
