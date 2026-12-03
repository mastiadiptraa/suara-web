import React from "react";
import Link from "next/link";
import PublicPageShell from "@/modules/landing-page/components/PublicPageShell";

export const metadata = {
  title: "FAQ — SUARA",
  description:
    "Pertanyaan yang sering diajukan tentang SUARA, pembagian dana, verifikasi 5 lapis, Impact Tracker, dan level donatur.",
};

const FAQ_SECTIONS = [
  {
    category: "Tentang SUARA",
    items: [
      {
        q: "Apa itu SUARA?",
        a: "SUARA adalah platform donasi untuk memulihkan usaha masyarakat terdampak bencana, lewat aplikasi dan situs web. Dananya disalurkan sebagai hibah modal.",
      },
      {
        q: "Apakah penerima harus mengembalikan dana?",
        a: "Tidak. Ini hibah, bukan pinjaman. Setiap penerima didanai satu kali, tanpa kewajiban mengembalikan dan tanpa potongan lanjutan.",
      },
    ],
  },
  {
    category: "Donasi & Pembagian Dana",
    items: [
      {
        q: "Bagaimana cara berdonasi?",
        a: "Pilih campaign pemulihan usaha, masuk atau daftar akun, baca dan setujui pembagian dana, isi nominal lalu bayar melalui QRIS, e-wallet, atau virtual account.",
      },
      {
        q: "Ke mana donasi saya pergi?",
        a: "5% untuk operasional (verifikasi, teknologi, pelaporan, audit) dan 95% diterima utuh oleh penerima—dibagi setara 47,5% untuk kebutuhan pribadi/rumah tangga dan 47,5% untuk dana usaha.",
      },
    ],
  },
  {
    category: "Verifikasi & Keamanan",
    items: [
      {
        q: "Bagaimana campaign diverifikasi?",
        a: "Melalui lima lapis: pencocokan data kejadian BPBD, verifikasi lapangan oleh relawan, konfirmasi perangkat desa/kelurahan, telaah verifikator SUARA, dan penyaluran terkontrol dengan bukti pembelian.",
      },
      {
        q: "Apakah data saya aman?",
        a: "Data dilindungi sesuai Kebijakan Privasi. SUARA tidak menyimpan data kartu pembayaran.",
      },
    ],
  },
  {
    category: "Impact Tracker & Level Donatur",
    items: [
      {
        q: "Apa itu Impact Tracker?",
        a: "Halaman untuk memantau usaha yang kamu dukung: progres dana, tahap dana, riwayat penyaluran, foto dampak, dan timeline dari Terdampak hingga Selesai.",
      },
      {
        q: "Bagaimana level donatur ditentukan?",
        a: "Berdasarkan total akumulasi donasi sejak donasi pertama (First Voice hingga SUARA Legend). Yang ditampilkan hanya level, bukan nominal, tanpa peringkat publik.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <PublicPageShell>
      <section className="bg-[#07215C] py-14 text-white md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#FEC028]">
            Pertanyaan Umum
          </span>
          <h1 className="mt-4 text-3xl leading-tight font-extrabold md:text-5xl">
            FAQ SUARA
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#EAF2FF]/90">
            SUARA masih dalam pengembangan dan belum menghimpun donasi dari
            publik. Jawaban di bawah menjelaskan rancangan layanan.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-8 px-6 py-12 md:py-16">
        {FAQ_SECTIONS.map((group) => (
          <div key={group.category} className="space-y-4">
            <h2 className="text-xl font-bold text-[#013394]">
              {group.category}
            </h2>
            <div className="space-y-3">
              {group.items.map((item) => (
                <div
                  key={item.q}
                  className="rounded-[20px] border border-[#D5E3F5] bg-white p-6 shadow-sm"
                >
                  <h3 className="text-base font-bold text-[#12233F]">
                    {item.q}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3A4B66]">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] bg-[#013394] p-7 text-white">
          <div>
            <h2 className="text-lg font-bold">Masih ada pertanyaan?</h2>
            <p className="mt-1 text-sm text-[#EAF2FF]/85">
              Hubungi kami di official.suara2026@gmail.com
            </p>
          </div>
          <Link
            href="/campaign"
            className="rounded-full bg-[#FEC028] px-6 py-3 text-sm font-bold text-[#07215C] transition-opacity hover:opacity-95"
          >
            Jelajahi Campaign →
          </Link>
        </div>
      </section>
    </PublicPageShell>
  );
}
