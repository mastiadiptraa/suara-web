import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Campaign } from "@/context/AppContext";

interface HeroSectionProps {
  isGuest: boolean;
  featuredCampaign: Campaign | null;
  progressPercent: number;
}

/**
 * Hero section Landing Page sesuai panduan visual & wireframe US-01.
 * Menampilkan tagline dengan sorotan #FFE45C, CTA utama, dan kartu foto campaign terverifikasi.
 */
export default function HeroSection({
  isGuest,
  featuredCampaign,
  progressPercent,
}: HeroSectionProps) {
  const imageSrc = featuredCampaign?.image ?? "/images/bu-siti.jpg";
  const campaignTitle = featuredCampaign?.title ?? "Warung Sembako Bu Siti";
  const campaignHref = featuredCampaign
    ? `/campaign/${featuredCampaign.id}`
    : "/campaign";

  return (
    <section className="bg-[#F7FAFE] py-8 md:py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-12 md:gap-12 md:px-10">
        <div className="md:col-span-6">
          <span className="inline-block rounded-full bg-[#EAF3FC] px-4 py-1.5 text-xs font-semibold text-[#013394] md:text-sm">
            Crowdfunding pemulihan usaha korban bencana
          </span>

          <h1 className="mt-4 text-[38px] leading-[1.08] font-extrabold tracking-tight text-[#013394] md:text-[54px] lg:text-[60px]">
            Bantu usaha bangkit,{" "}
            <span className="inline-block rounded-md bg-[#FFE45C] px-2 py-0.5 text-[#12233F]">
              lanjutkan kebaikan
            </span>
          </h1>

          <p className="mt-5 text-[17px] leading-[1.7] text-[#3A4B66] md:text-[18px]">
            SUARA menghubungkan donatur dengan pelaku usaha kecil terdampak
            bencana yang butuh modal untuk pulih. Hibah modal, bukan pinjaman.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/campaign"
              className="inline-flex items-center justify-center rounded-full bg-[#013394] px-7 py-3.5 text-base font-semibold text-white shadow-suara-sm transition-colors hover:bg-[#01256E]"
            >
              Jelajahi campaign
            </Link>

            {isGuest && (
              <Link
                href="/register"
                className="inline-flex items-center justify-center rounded-full border border-[#013394] bg-white px-7 py-3.5 text-base font-semibold text-[#013394] transition-colors hover:bg-[#EAF3FC]"
              >
                Daftar gratis
              </Link>
            )}
          </div>
        </div>

        <div className="md:col-span-6">
          <Link
            href={campaignHref}
            className="group relative block overflow-hidden rounded-[22px] border border-[#D5E3F5] bg-white shadow-suara"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden md:aspect-[4/3]">
              <Image
                src={imageSrc}
                alt={campaignTitle}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                loading="eager"
              />
            </div>

            <div className="pointer-events-none absolute inset-x-3 bottom-3 md:inset-x-4 md:bottom-4">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-[#12233F] shadow-suara-sm backdrop-blur-sm md:text-sm">
                <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#0C7A53]" />
                <span className="truncate">
                  <strong className="font-bold text-[#013394]">Terverifikasi</strong>{" "}
                  · {campaignTitle} · {progressPercent}%
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
