# UF-11 — Donor Level & Badge Flow

**Sumber:** `UF-11_Donor_Level_Badge_Flow.png` · **Story terkait:** Donor Level & Badge
**Aktor:** Sistem

## Ringkasan Alur
Sistem mengambil total donasi settled bersih refund → menentukan level sesuai ambang → jika level naik: perbarui badge dan kirim notifikasi apresiasi; jika tidak: perbarui progres saja → simpan di profil.

## Diagram

```mermaid
flowchart TD
    A([Mulai]) --> B[Ambil total donasi settled bersih refund]
    B --> C[Tentukan level sesuai ambang]
    C --> D{Level naik?}
    D -->|Ya| E[Perbarui badge + kirim notifikasi apresiasi]
    D -->|Tidak| F[Perbarui progres saja]
    E --> G[Simpan di profil]
    F --> G

    classDef base fill:#E3F2FD,stroke:#1565C0,color:#0D2A5C;
    class A,B,C,D,E,F,G base;
```

## Ambang Level
| Level / Badge | Total Donasi Settled |
|---------------|----------------------|
| First Voice | Rp1 – Rp100.000 |
| Kind Voice | Rp100.001 – Rp350.000 |
| Impact Voice | Rp350.001 – Rp1.000.000 |
| Change Maker | Rp1.000.001 – Rp5.000.000 |
| Impact Champion | Rp5.000.001 – Rp9.999.999 |
| SUARA Legend | ≥ Rp10.000.000 |
