<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md — Standar Struktur Folder & Output Kode

Dokumen ini adalah acuan teknis utama bagi AI Agent dan developer. Acuan spesifikasi produk dan visual mengacu langsung ke dokumen sumber:
- **Spesifikasi Produk**: Lihat `product/_general/prd.md` dan dokumen fitur di `product/<nama-fitur>/`.
- **Panduan Visual & Brand**: Lihat `product/_general/brandguidelane.md`.

---

## 1. Aturan Struktur Folder

Proyek menggunakan pendekatan arsitektur modular berbasis fitur (*feature-based modular architecture*):

```text
suara-app/
├── app/                  # Next.js App Router (Hanya routing, layout, & entry point halaman)
├── modules/              # Modul domain fitur (Satu fitur = satu folder)
├── product/              # Dokumentasi spesifikasi produk (PRD, US, WF, UF, MO)
├── shared/               # Kode yang dipakai bersama lintas fitur
├── db/                   # Konfigurasi database, skema, migrasi, dan seed
├── public/               # Aset statis
└── ...konfigurasi proyek (next.config.ts, tsconfig.json, eslint, dll.)
```

### Rincian & Batasan Direktori:

1. **`product/` (Sumber Kebenaran Spesifikasi)**:
   - Berisi dokumentasi PRD, User Story (`US`), Wireframe (`WF`), User Flow (`UF`), dan Mockup (`MO`).
   - **Aturan**:
     - **Wajib dibaca sebelum menulis kode**: Agent dilarang membuat asumsi logika bisnis atau alur layar tanpa membaca folder `product/` terkait terlebih dahulu.
     - Dilarang mengubah atau menghapus isi folder `product/` kecuali ada instruksi eksplisit dari pengguna.

2. **`modules/` (Implementasi Logika Fitur)**:
   - **Aturan**: **Satu fitur = satu folder di `modules/`**, berpasangan langsung dengan folder dokumentasi di `product/` (contoh: `product/auth` berpasangan dengan `modules/auth`).
   - Setiap folder modul mengemas komponen internal fitur, custom hooks, state/context spesifik fitur, dan definisi tipe data lokal fitur.
   - Dilarang mengekspos logika internal fitur ke folder `shared/`.

3. **`app/` (Routing & Layout Next.js)**:
   - Digunakan murni untuk file-system routing Next.js (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `route.ts`).
   - File `page.tsx` harus ringkas dan bertindak sebagai *thin wrapper* yang memanggil komponen dari `modules/`.

4. **`shared/` (Elemen Reusable Lintas Fitur)**:
   - Hanya untuk kode yang benar-benar digunakan oleh lebih dari satu modul:
     - `shared/components/`: Komponen UI umum (Button, Input, Card, Modal, dll.).
     - `shared/utils/`: Fungsi utilitas murni (formatter angka/mata uang, manipulasi tanggal, string helper).
     - `shared/hooks/`: Custom hooks global yang tidak terikat pada satu domain fitur.
     - `shared/types/`: Definisi tipe data dan kontrak global.

5. **`db/` (Data Persistence Layer)**:
   - Skema basis data, konfigurasi client/ORM, script migrasi, dan repository queries.

---

## 2. Aturan Output Kode (Code Quality & Standards)

Seluruh kode yang dihasilkan wajib memenuhi standar berikut:

### A. Next.js App Router & React Modern
- Pisahkan Server Component dan Client Component secara tegas.
- Berikan direktif `"use client";` hanya pada file komponen yang benar-benar membutuhkan state React, custom hooks, event listeners browser, atau lifecycle hooks.
- Komponen atau hook yang menggunakan `useSearchParams()` wajib dibungkus di dalam boundary `<Suspense>` untuk mencegah deopt pada build time.

### B. TypeScript Ketat (Strict Typing)
- Dilarang menggunakan tipe `any`. Gunakan tipe eksplisit, `interface`, `type`, atau generic yang sesuai.
- Seluruh props komponen, parameter fungsi, dan return value harus memiliki anotasi tipe yang jelas.
- Kode harus lolos validasi kompilasi tanpa error saat dicek menggunakan `npx tsc --noEmit`.

### C. Kebersihan Kode (Clean Code & Linting)
- Hapus seluruh variabel, parameter, fungsi, maupun modul import yang tidak digunakan (*zero dead code*).
- Kode harus lolos validasi linter tanpa error dan tanpa warning (`npm run lint`).
- Terapkan penanganan status UI yang lengkap pada setiap komponen interaktif:
  - Default / Idle
  - Loading / Skeleton
  - Empty State
  - Error State (dengan opsi retry / penanganan masalah koneksi)
  - Success State

---

## 3. Alur Kerja (Workflow)

Saat mengeksekusi instruksi tugas, ikuti tahapan kerja berurutan:

```mermaid
flowchart TD
    A[Terima Instruksi] --> B[Pelajari Dokumen di product/]
    B --> C[Tentukan Struktur Folder modules/ / app/ / shared/]
    C --> D[Tulis Implementasi Kode]
    D --> E[Verifikasi TypeScript: npx tsc --noEmit]
    E --> F[Verifikasi Linter: npm run lint]
    F --> G[Selesai & Konfirmasi]
```

1. **Discovery**: Baca dokumentasi terkait di `product/<nama-fitur>/`, `product/_general/prd.md`, dan `product/_general/brandguidelane.md`.
2. **Structuring**: Pastikan penempatan file mengikuti aturan modular: fitur baru di `modules/<nama-fitur>/`, rute di `app/`, dan reusable di `shared/`.
3. **Coding**: Tulis kode yang rapi, modular, dan type-safe.
4. **Verification**: Jalankan `npx tsc --noEmit` dan `npm run lint`. Pastikan keduanya keluar dengan kode `0` sebelum menyelesaikan tugas.
