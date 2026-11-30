## US-10 — Donor Level & Badge

**User Story:** Sebagai donatur, saya ingin level dan badge saya diperbarui otomatis berdasarkan total donasi, agar kontribusi saya diapresiasi.

**Acceptance Criteria:**
1. Level dihitung dari total akumulasi donasi settled (bersih refund).
2. Ambang level dan badge:

| Level / Badge | Total Donasi Settled |
|---------------|----------------------|
| First Voice | Rp1 – Rp100.000 |
| Kind Voice | Rp100.001 – Rp350.000 |
| Impact Voice | Rp350.001 – Rp1.000.000 |
| Change Maker | Rp1.000.001 – Rp5.000.000 |
| Impact Champion | Rp5.000.001 – Rp9.999.999 |
| SUARA Legend | ≥ Rp10.000.000 |

3. Hanya donasi berstatus settled yang dihitung; donasi yang direfund dikurangkan.
4. Hanya level yang tampil ke publik (nominal dan peringkat tidak ditampilkan).
5. Kenaikan level memicu notifikasi apresiasi.
6. Profil menampilkan level, badge, dan progres menuju level berikutnya (US-11).

```mermaid
flowchart TD
    A([Mulai]) --> B[Ambil total donasi settled bersih refund]
    B --> C[Tentukan level sesuai ambang]
    C --> D{Level naik?}
    D -->|Ya| E[Perbarui badge + kirim notifikasi apresiasi]
    D -->|Tidak| F[Perbarui progres saja]
    E --> G[Simpan di profil]
    F --> G
```
