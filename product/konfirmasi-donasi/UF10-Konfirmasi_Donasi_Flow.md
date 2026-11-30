# UF-10 — Konfirmasi Donasi Flow

**Sumber:** `UF-10_Konfirmasi_Donasi_Flow.png` · **Story terkait:** Konfirmasi Donasi
**Aktor:** Sistem, donatur

## Ringkasan Alur
Transaksi dicatat → tampil konfirmasi + tanda terima → progres campaign diperbarui → Donor Level & Badge diperbarui.

## Diagram

```mermaid
flowchart TD
    A([Mulai]) --> B[Catat transaksi]
    B --> C[Tampil konfirmasi + tanda terima]
    C --> D[Perbarui progres campaign]
    D --> E[Perbarui Donor Level & Badge]

    classDef base fill:#E3F2FD,stroke:#1565C0,color:#0D2A5C;
    class A,B,C,D,E base;
```

## Keterangan Langkah
| Langkah | Keterangan |
|---------|-----------|
| Catat transaksi | ID transaksi, campaign, nominal, metode, waktu |
| Tampil konfirmasi + tanda terima | Dapat dilihat lagi di Riwayat Donasi |
| Perbarui progres campaign | Sesuai nominal donasi |
| Perbarui Donor Level & Badge | Memicu flow Donor Level & Badge |
