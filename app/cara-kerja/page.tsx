import React from "react";
import Link from "next/link";
import PublicPageShell from "@/modules/landing-page/components/PublicPageShell";

export const metadata = {
  title: "Cara Kerja — SUARA",
  description:
    "Alur dan journey donatur serta penerima manfaat di platform SUARA: Donate, Recover, Continue.",
};

const DONOR_JOURNEY = [
  {
    stage: "Temukan",
    action: "Menjelajah tanpa perlu masuk akun",
    output: "Daftar campaign terverifikasi",
  },
  {
    stage: "Pilih",
    action: "Membuka detail campaign",
    output: "Foto, lokasi, label Terverifikasi, kebutuhan, progres, sisa hari",
  },
  {
    stage: "Donasi",
    action: "Masuk, setujui pembagian dana, isi nominal, bayar",
    output: "Simulasi pembagian, QRIS, dompet elektronik, virtual account",
  },
  {
    stage: "Pantau",
    action: "Membuka Impact Tracker",
    output: "Tahap dana, bukti, foto, timeline",
  },
  {
    stage: "Lanjutkan",
    action: "Mendukung usaha lain",
    output: "Ajakan ke campaign terdampak lainnya",
  },
  {
    stage: "Dihargai",
    action: "Melihat level kebaikan",
    output: "Level, badge, riwayat dampak",
  },
];

const RECOVERY_STATUSES = [
  { status: "Terdampak", proof: "Foto kondisi, ringkasan kerugian, data wilayah BPBD" },
  { status: "Terverifikasi", proof: "Nama relawan verifikator, tanggal verifikasi" },
  { status: "Dana tersalurkan", proof: "Nota pembelian atau bukti transfer ke pemasok" },
  { status: "Mulai beroperasi", proof: "Foto usaha, estimasi omzet awal" },
  { status: "Pulih", proof: "Pernyataan penerima dan relawan, perkembangan omzet" },
  { status: "Selesai", proof: "Laporan akhir penggunaan dana" },
];

export default function CaraKerjaPage() {
  return (
    <PublicPageShell>
      <section className="bg-[#07215C] py-14 text-white md:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#FEC028]">
            Alur &amp; Journey SUARA
          </span>
          <h1 className="mt-4 text-3xl leading-tight font-extrabold md:text-5xl">
            Cara Kerja SUARA
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#EAF2FF]/90">
            Tiga langkah sederhana—Donate, Recover, Continue—dengan transparansi
            pembagian dana dan bukti pemulihan di setiap tahap.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl space-y-10 px-6 py-12 md:py-16">
        {/* Journey Donatur */}
        <div>
          <h2 className="text-2xl font-bold text-[#013394]">Journey Donatur</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {DONOR_JOURNEY.map((item, idx) => (
              <div
                key={item.stage}
                className="rounded-[22px] border border-[#D5E3F5] bg-white p-6 shadow-sm"
              >
                <span className="text-xs font-bold text-[#3DABFA]">
                  Tahap {idx + 1}
                </span>
                <h3 className="mt-1 text-lg font-bold text-[#013394]">
                  {item.stage}
                </h3>
                <p className="mt-2 text-sm text-[#12233F]">{item.action}</p>
                <p className="mt-2 text-xs text-[#3A4B66]">
                  <strong>Tampilan:</strong> {item.output}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Status Pemulihan Usaha */}
        <div>
          <h2 className="text-2xl font-bold text-[#013394]">
            6 Status Pemulihan Usaha (Impact Tracker)
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {RECOVERY_STATUSES.map((item, idx) => (
              <div
                key={item.status}
                className="rounded-[20px] border border-[#D5E3F5] bg-white p-5 shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#013394] text-xs font-bold text-[#FEC028]">
                    {idx + 1}
                  </span>
                  <h3 className="text-base font-bold text-[#12233F]">
                    {item.status}
                  </h3>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#3A4B66]">
                  {item.proof}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] bg-[#013394] p-7 text-white">
          <div>
            <h2 className="text-xl font-bold">Siap mulai berdonasi?</h2>
            <p className="mt-1 text-sm text-[#EAF2FF]/85">
              Pilih campaign pemulihan usaha yang ingin kamu dukung hari ini.
            </p>
          </div>
          <Link
            href="/campaign"
            className="rounded-full bg-[#FEC028] px-6 py-3 text-sm font-bold text-[#07215C] transition-opacity hover:opacity-95"
          >
            Lihat Campaign →
          </Link>
        </div>
      </section>
    </PublicPageShell>
  );
}
