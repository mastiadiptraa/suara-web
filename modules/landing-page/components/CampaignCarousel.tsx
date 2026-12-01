"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Campaign } from "@/context/AppContext";
import type { CampaignLoadStatus } from "@/modules/landing-page/types";

interface CampaignCarouselProps {
  campaigns: Campaign[];
  loadStatus: CampaignLoadStatus;
  activeSlideIndex: number;
  carouselRef: React.RefObject<HTMLDivElement | null>;
  onCarouselScroll: () => void;
  onSelectSlide: (index: number) => void;
  onRetry: () => void;
}

function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString("id-ID")}`;
}

/**
 * Menampilkan maksimal 3 campaign aktif yang lolos 4 lapis verifikasi
 * dalam tata letak carousel geser samping (mobile) dan grid (desktop),
 * lengkap dengan state Loading, Empty, Error, dan Success.
 */
export default function CampaignCarousel({
  campaigns,
  loadStatus,
  activeSlideIndex,
  carouselRef,
  onCarouselScroll,
  onSelectSlide,
  onRetry,
}: CampaignCarouselProps) {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#3DABFA] uppercase md:text-sm">
              CAMPAIGN TERKINI
            </p>
            <h2 className="mt-2 text-[26px] leading-[1.2] font-bold text-[#013394] md:text-[36px]">
              Menunggu uluran tangan
            </h2>
          </div>

          <Link
            href="/campaign"
            className="shrink-0 text-sm font-semibold text-[#013394] transition-colors hover:text-[#3DABFA] md:text-base"
          >
            Lihat semua
          </Link>
        </div>

        {/* Loading State: Skeleton 3 kartu */}
        {loadStatus === "loading" && (
          <div className="mt-6 grid gap-4 md:mt-8 md:grid-cols-3 md:gap-6">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="animate-pulse rounded-[22px] border border-[#D5E3F5] bg-[#F7FAFE] p-4"
              >
                <div className="aspect-[16/10] w-full rounded-[16px] bg-[#D5E3F5]/70" />
                <div className="mt-4 h-5 w-3/4 rounded bg-[#D5E3F5]/80" />
                <div className="mt-2 h-4 w-1/2 rounded bg-[#D5E3F5]/60" />
                <div className="mt-4 h-2.5 w-full rounded-full bg-[#D5E3F5]/70" />
                <div className="mt-5 h-10 w-full rounded-full bg-[#D5E3F5]/80" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {loadStatus === "error" && (
          <div className="mt-6 rounded-[22px] border border-[#D5E3F5] bg-[#F7FAFE] p-8 text-center md:mt-8">
            <p className="text-base font-semibold text-[#12233F]">
              Campaign belum bisa dimuat
            </p>
            <p className="mt-1 text-sm text-[#3A4B66]">
              Periksa koneksi internetmu lalu coba muat ulang daftar campaign.
            </p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-[#013394] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#01256E]"
            >
              Coba lagi
            </button>
          </div>
        )}

        {/* Empty State */}
        {loadStatus === "success" && campaigns.length === 0 && (
          <div className="mt-6 rounded-[22px] border border-[#D5E3F5] bg-[#F7FAFE] p-8 text-center md:mt-8">
            <p className="text-base font-semibold text-[#12233F]">
              Belum ada campaign aktif
            </p>
            <p className="mt-1 text-sm text-[#3A4B66]">
              Campaign terverifikasi akan tampil di sini setelah siap dibuka.
            </p>
          </div>
        )}

        {/* Success State */}
        {loadStatus === "success" && campaigns.length > 0 && (
          <>
            <div
              ref={carouselRef}
              onScroll={onCarouselScroll}
              className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:mt-8 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0"
            >
              {campaigns.map((campaign, index) => {
                const progress =
                  campaign.targetAmount > 0
                    ? Math.min(
                      100,
                      Math.round(
                        (campaign.collectedAmount / campaign.targetAmount) * 100
                      )
                    )
                    : 0;

                return (
                  <article
                    key={campaign.id}
                    className="flex w-[84%] shrink-0 snap-start flex-col justify-between rounded-[22px] border border-[#D5E3F5] bg-white p-4 shadow-suara-card transition-shadow hover:shadow-suara-sm md:w-auto"
                  >
                    <div>
                      <Link
                        href={`/campaign/${campaign.id}`}
                        className="block overflow-hidden rounded-[16px] bg-[#EAF3FC]"
                      >
                        <div className="relative aspect-[16/10] w-full">
                          <Image
                            src={campaign.image}
                            alt={campaign.title}
                            fill
                            sizes="(max-width: 768px) 84vw, 33vw"
                            className="object-cover"
                            loading={index === 0 ? "eager" : "lazy"}
                          />
                        </div>
                      </Link>

                      <div className="mt-4">
                        <Link
                          href={`/campaign/${campaign.id}`}
                          className="block text-[18px] font-bold text-[#12233F] transition-colors hover:text-[#013394]"
                        >
                          {campaign.title}
                        </Link>
                        <p className="mt-1 text-sm text-[#3A4B66]">
                          {campaign.location}
                        </p>
                      </div>

                      <div className="mt-4">
                        <p className="text-sm font-semibold text-[#12233F]">
                          {formatRupiah(campaign.collectedAmount)}{" "}
                          <span className="font-normal text-[#3A4B66]">
                            dari {formatRupiah(campaign.targetAmount)}
                          </span>
                        </p>

                        <div
                          className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#EAF3FC]"
                          role="progressbar"
                          aria-valuenow={progress}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`Progres donasi ${campaign.title}`}
                        >
                          <div
                            className="h-full rounded-full bg-[#013394] transition-all"
                            style={{ width: `${progress}%` }}
                          />
                        </div>

                        <p className="mt-2 text-xs font-medium text-[#3A4B66]">
                          {campaign.daysLeft} hari lagi
                        </p>
                      </div>
                    </div>

                    <Link
                      href={`/campaign/${campaign.id}`}
                      className="mt-4 inline-flex w-full items-center justify-center rounded-full border border-[#013394] bg-white px-5 py-2.5 text-sm font-semibold text-[#013394] transition-colors hover:bg-[#013394] hover:text-white"
                    >
                      Bantu {campaign.ownerName}
                    </Link>
                  </article>
                );
              })}
            </div>

            {/* PageDots untuk mobile carousel */}
            {campaigns.length > 1 && (
              <div
                className="mt-4 flex items-center justify-center gap-2 md:hidden"
                aria-label="Indikator slide campaign"
              >
                {campaigns.map((campaign, index) => {
                  const isActive = index === activeSlideIndex;
                  return (
                    <button
                      key={campaign.id}
                      type="button"
                      onClick={() => onSelectSlide(index)}
                      aria-label={`Tampilkan campaign ${index + 1}`}
                      aria-current={isActive ? "true" : "false"}
                      className={`h-2 rounded-full transition-all ${isActive
                          ? "w-6 bg-[#013394]"
                          : "w-2 bg-[#D5E3F5] hover:bg-[#3DABFA]"
                        }`}
                    />
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
