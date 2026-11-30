# UF-14 — Voucher Mitra Flow

**Sumber:** `UF-14_Voucher_Mitra_Flow.png` · **Story terkait:** Voucher Mitra pada Level ≥ Change Maker (prioritas W / backlog)
**Aktor:** Donatur, sistem, mitra

## Ringkasan Alur
Donatur mencapai level baru → jika level ≥ Change Maker, sistem menentukan voucher sesuai level (nilai kecil dan seragam) → jika voucher mitra tersedia, notifikasi dikirim setelah level tercapai → donatur membuka tawaran dari notifikasi atau Profil → terima: masuk "Voucher Saya" (kode, masa berlaku, syarat mitra) lalu dipakai atau kedaluwarsa; tolak: status Ditolak, level dan badge tidak berubah.

## Legenda Warna
Biru = proses · Kuning = keputusan · Ungu putus-putus = aturan khusus voucher · Merah = ditolak · Hijau = mulai / selesai

## Diagram

```mermaid
flowchart TD
    A([Mulai<br/>Donatur mencapai level baru - US-10]) --> B{Level >= Change Maker?}
    B -->|Tidak| Z1([Selesai<br/>Tidak ada voucher])
    B -->|Ya| C[Sistem tentukan voucher sesuai level<br/>Nilai kecil dan seragam per level]
    C --> D{Voucher mitra tersedia?}
    D -->|Tidak| Z2([Selesai<br/>Tidak ada voucher, level dan badge tetap])
    D -->|Ya| E[Kirim notifikasi voucher<br/>SETELAH level tercapai]
    E --> F[Donatur buka tawaran voucher<br/>dari notifikasi atau Profil]
    F --> G{Terima voucher?}
    G -->|Tolak| H[Voucher berstatus Ditolak<br/>Level, badge, dan apresiasi lain tidak berubah]
    H --> Z3([Selesai])
    G -->|Terima| I[Voucher masuk Voucher Saya di Profil<br/>Kode, masa berlaku, syarat mitra]
    I --> J{Dipakai sebelum masa berlaku?}
    J -->|Ya| K[Donatur pakai di mitra<br/>Status Dipakai]
    J -->|Tidak| L[Status Kedaluwarsa]
    K --> Z4([Selesai])
    L --> Z4

    classDef proc fill:#E3F2FD,stroke:#1565C0,color:#0D2A5C;
    classDef dec fill:#FFF3C4,stroke:#C9A100,color:#5C4600;
    classDef spec fill:#EDE3FB,stroke:#7E57C2,color:#3B1F7A,stroke-dasharray:5 3;
    classDef alt fill:#FDE3E6,stroke:#D32F2F,color:#7A1020;
    classDef done fill:#DFF5E3,stroke:#2E7D32,color:#124D1E;
    class C,E,F spec;
    class I,K,L proc;
    class B,D,G,J dec;
    class H alt;
    class A,Z1,Z2,Z3,Z4 done;
```

## Keterangan Titik Keputusan
| Keputusan | Hasil |
|-----------|-------|
| Level >= Change Maker? | Tidak → tidak ada voucher · Ya → tentukan voucher |
| Voucher mitra tersedia? | Tidak → tidak ada voucher, level dan badge tetap · Ya → kirim notifikasi |
| Terima voucher? | Tolak → status Ditolak · Terima → masuk Voucher Saya |
| Dipakai sebelum masa berlaku? | Ya → status Dipakai · Tidak → status Kedaluwarsa |
