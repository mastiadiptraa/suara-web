import React from "react";
import Link from "next/link";
import Image from "next/image";
import PublicPageShell from "@/modules/landing-page/components/PublicPageShell";

export const metadata = {
  title: "Tentang Kami — SUARA",
  description:
    "Kami mahasiswa Administrasi Keuangan dan Perbankan Sekolah Vokasi UI yang membangun SUARA agar usaha kecil terdampak bencana bisa bangkit lagi.",
};

const TEAM_MEMBERS = [
  {
    name: "Amanda Putri Febriyanti",
    role: "Scrum Master",
    photo: "/images/team-amanda.jpg",
    quote:
      "Setiap kepedulian membawa harapan, setiap kontribusi membuka jalan untuk bangkit, dan setiap langkah kecil dapat menciptakan perubahan yang berarti.",
  },
  {
    name: "Ine Nova Kirani",
    role: "UI/UX Designer",
    photo: "/images/team-ine.jpg",
    quote:
      "Setiap kepedulian layak menemukan jalannya untuk menjadi harapan dan perubahan.",
  },
  {
    name: "Chika Ayu Prastiara Putri",
    role: "System Analyst",
    photo: "/images/team-chika.jpg",
    quote:
      "Understanding needs, designing solutions. Karena sistem yang baik berawal dari pemahaman yang tepat terhadap setiap kebutuhan.",
  },
  {
    name: "Rizqika Mahiastari Putri",
    role: "QA/Tester",
    photo: "/images/team-rizqika.jpg",
    quote:
      "Every voice matters, every kindness counts, and every contribution creates hope.",
  },
  {
    name: "Mastiadi Putra",
    role: "Vibe Coder",
    photo: "/images/team-mastiadi.jpg",
    quote:
      "Turning ideas into reality, one prompt at a time. Karena setiap ide punya potensi untuk diwujudkan menjadi sesuatu yang bermakna.",
  },
];

export default function TentangKamiPage() {
  return (
    <PublicPageShell>
      {/* Hero */}
      <section className="bg-[#07215C] py-14 text-white md:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#FEC028]">
            Tentang Kami · Kelompok 1 KIKD A
          </span>
          <h1 className="mt-4 text-3xl leading-tight font-extrabold md:text-5xl">
            Kami mahasiswa, dan kami ingin{" "}
            <span className="inline-block rounded-xl bg-[#FFE45C] px-3 py-0.5 text-[#12233F]">
              usaha kecil bangkit lagi.
            </span>
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#EAF2FF]/90 md:text-lg">
            Kami lima mahasiswa Administrasi Keuangan dan Perbankan, Sekolah
            Vokasi Universitas Indonesia. SUARA lahir dari satu pertanyaan
            sederhana: setelah banjir surut dan kamera pergi, siapa yang
            membantu pemilik warung membuka warungnya lagi?
          </p>
        </div>
      </section>

      {/* Cerita & Misi */}
      <section className="mx-auto max-w-5xl space-y-10 px-6 py-12 md:py-16">
        <div className="rounded-[24px] border border-[#D5E3F5] bg-white p-7 shadow-sm md:p-10">
          <h2 className="text-2xl font-bold text-[#013394]">
            Bukan hanya rumah yang hilang
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#3A4B66]">
            Saat bencana datang, yang rusak bukan hanya rumah. Warung, perahu,
            kebun, dan mesin jahit ikut hilang, dan itu sumber penghasilan satu
            keluarga. SUARA adalah platform donasi hibah modal untuk memulihkan
            usaha masyarakat terdampak bencana—tanpa beban utang, transparan,
            dan berbukti di setiap tahap melalui Impact Tracker.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[24px] border border-[#D5E3F5] bg-white p-7 shadow-sm">
            <h2 className="text-xl font-bold text-[#013394]">Misi Kami</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#3A4B66]">
              <li>
                1. Membantu pelaku usaha mikro dan kecil terdampak bencana
                memperoleh modal pemulihan tanpa beban utang.
              </li>
              <li>
                2. Menyediakan saluran donasi yang transparan, terarah, dan
                akuntabel.
              </li>
              <li>
                3. Mengubah donasi yang reaktif menjadi kebaikan berkelanjutan.
              </li>
              <li>
                4. Menghormati penerima dengan menyebut nama dan usahanya secara
                bermartabat.
              </li>
            </ul>
          </div>

          <div className="rounded-[24px] border border-[#D5E3F5] bg-white p-7 shadow-sm">
            <h2 className="text-xl font-bold text-[#013394]">Visi Kami</h2>
            <p className="mt-4 text-base leading-relaxed text-[#3A4B66]">
              Usaha kecil yang terdampak bencana bisa bangkit dengan dukungan
              publik yang tepercaya.
            </p>
            <div className="mt-6 rounded-2xl bg-[#EAF3FC] p-4 text-xs leading-relaxed text-[#12233F]">
              <strong>Catatan:</strong> SUARA saat ini masih dalam pengembangan
              sebagai karya inovasi mahasiswa. Semua nama, foto, dan angka
              campaign adalah contoh ilustrasi.
            </div>
          </div>
        </div>

        {/* Tim di Balik SUARA */}
        <div>
          <h2 className="text-2xl font-bold text-[#013394]">
            Tim di Balik SUARA
          </h2>
          <p className="mt-2 text-sm text-[#3A4B66]">
            Kelompok 1 KIKD A — Sekolah Vokasi Universitas Indonesia. Lima orang,
            satu tujuan.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="flex flex-col rounded-[22px] border border-[#D5E3F5] bg-white p-6 shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#D5E3F5] bg-[#EAF3FC]">
                    <Image
                      src={member.photo}
                      alt={`${member.name}, ${member.role}`}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#12233F]">
                      {member.name}
                    </h3>
                    <span className="mt-1 inline-block rounded-full bg-[#EAF3FC] px-3 py-0.5 text-xs font-semibold text-[#013394]">
                      {member.role}
                    </span>
                  </div>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#3A4B66] italic">
                  &ldquo;{member.quote}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] bg-[#013394] p-7 text-white">
          <div>
            <h2 className="text-xl font-bold">Ingin melihat usaha yang dibantu?</h2>
            <p className="mt-1 text-sm text-[#EAF2FF]/85">
              Kontak resmi: official.suara2026@gmail.com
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
