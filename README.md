# SUARA Web App

Platform *donation-based crowdfunding* untuk pemulihan UMKM terdampak bencana.

---

## Menjalankan Secara Lokal

1. Pastikan dependensi terpasang:
   ```bash
   npm install
   ```
2. (Opsional untuk mode database aktif) Salin `.env.example` menjadi `.env` lalu isi `DATABASE_URL` dan `JWT_SECRET`.
   - Jika `.env` / `DATABASE_URL` belum diisi, aplikasi tetap bisa dijalankan dalam mode demo lokal (`localStorage`).
3. Jalankan server development:
   ```bash
   npm run dev
   ```
4. Buka [http://localhost:3000](http://localhost:3000) di browser.

---

## Menghubungkan Database PostgreSQL (Supabase / Neon) untuk Lokal & Vercel

Skema database berada di `db/schema.prisma` menggunakan **Prisma ORM** dan **PostgreSQL**.

### 1. Siapkan Database PostgreSQL Gratis (Supabase / Neon)
- **Supabase:** Buat proyek baru → buka **Connect / Project Settings → Database** → salin *Connection String* (**Session Pooler / Transaction Pooler** untuk Vercel).
- **Neon:** Buat proyek baru → salin connection string `postgresql://...?sslmode=require`.

### 2. Isi `.env` Lokal & Dorong Skema ke Database
Salin `.env.example` menjadi `.env`, isi `DATABASE_URL` dan `JWT_SECRET`, lalu jalankan:
```bash
npx prisma generate
npx prisma db push
npm run db:seed
```
Untuk mengecek koneksi database saat dev server berjalan, buka:
- `http://localhost:3000/api/health`

### 3. Deploy ke Vercel
1. Di **Vercel → Project Settings → General**, atur **Node.js Version** ke **20.x** atau **22.x LTS**.
2. Di **Vercel → Project Settings → Environment Variables**, tambahkan:
   - `DATABASE_URL` = URL PostgreSQL Supabase/Neon Anda
   - `JWT_SECRET` = string acak minimal 32 karakter
   - *(Opsional)* `NEXT_PUBLIC_QRIS_STATIC` = string payload QRIS statis merchant resmi
3. Deploy — skrip `postinstall` dan `build` otomatis menjalankan `prisma generate`, dan aplikasi otomatis mengisi data awal bila tabel campaign masih kosong.
