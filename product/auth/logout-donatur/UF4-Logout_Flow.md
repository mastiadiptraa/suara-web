# UF-04 — Logout Flow (Donatur)

**Sumber:** `UF-04_Logout_Flow.png` · **Story terkait:** Logout Donatur
**Aktor:** Donatur

## Ringkasan Alur
Donatur membuka menu Profil → klik Logout → sistem meminta konfirmasi → Batal: tetap di Profil; Ya: sesi dihapus dan kembali ke Landing Page mode tamu.

## Diagram

```mermaid
flowchart TD
    A([Mulai]) --> B[Menu Profil]
    B --> C[Klik Logout]
    C --> D{Konfirmasi?}
    D -->|Batal| E[Tetap di Profil]
    D -->|Ya| F[Hapus sesi]
    F --> G[Landing Page mode tamu]

    classDef base fill:#E3F2FD,stroke:#1565C0,color:#0D2A5C;
    class A,B,C,D,E,F,G base;
```

## Keterangan Titik Keputusan
| Keputusan | Hasil |
|-----------|-------|
| Konfirmasi? | Batal → tetap di Profil · Ya → hapus sesi, ke Landing Page mode tamu |
