# UF-16 — Upload Foto Perkembangan Usaha Flow

**Sumber:** `UF-16_Upload_Foto_Perkembangan_Usaha_Flow.png` · **Story terkait:** Upload Foto Perkembangan Usaha (Post-MVP)
**Aktor:** Penerima manfaat (didampingi relawan), relawan / admin SUARA (peninjau)

## Ringkasan Alur
Penerima masuk Dashboard → menu update aktif jika KYC Terverifikasi dan dana sudah tersalurkan (jika tidak, menu nonaktif + pesan alasan) → pilih campaign / usaha → Tambah Update Perkembangan → pilih jenis update → ambil/pilih foto (maks. 5) → isi keterangan dan centang izin jika ada orang → validasi (gagal: error per kolom) → kirim update (gagal: simpan sebagai draf, kirim ulang) → status Menunggu tinjauan + notifikasi → relawan / admin meninjau: Disetujui → foto tampil di Impact Tracker dan Impact Update dikirim ke donatur; Perlu diperbaiki → notifikasi + alasan, penerima mengunggah ulang.

## Legenda Warna
Biru = proses · Kuning = keputusan · Ungu putus-putus = proses relawan / admin · Merah = error / alternatif · Hijau = mulai / selesai

## Diagram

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

## Keterangan Titik Keputusan
| Keputusan | Hasil |
|-----------|-------|
| KYC Terverifikasi dan dana sudah tersalurkan? | Tidak → menu nonaktif + pesan alasan · Ya → pilih campaign / usaha |
| Foto dan data valid? | Tidak → error per kolom (format, ukuran, keterangan kosong), kembali ke foto · Ya → kirim update |
| Pengiriman berhasil? | Tidak → simpan sebagai draf, kirim ulang · Ya → Menunggu tinjauan |
| Hasil tinjauan | Disetujui → tampil di Impact Tracker + Impact Update ke donatur · Perlu diperbaiki → notifikasi + alasan, unggah ulang |
