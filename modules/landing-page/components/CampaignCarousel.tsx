"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useApp, Campaign } from "@/context/AppContext";
import { LANDING_CONTAINER_CLASS, formatRupiah } from "../utils/formatters";

interface CampaignCarouselProps {
  initialStatus?: "ready" | "loading" | "error";
}

export default function CampaignCarousel({
  initialStatus = "ready",
}: CampaignCarouselProps) {
  const { campaigns } = useApp();
  const [status, setStatus] = useState<"ready" | "loading" | "error">(
    initialStatus
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Maksimal 3 campaign aktif terverifikasi sesuai wireframe US-01
  const featuredCampaigns: Campaign[] = campaigns
    .filter((c) => !c.isEnded && !c.isCompleted)
    .slice(0, 3);

  const getStepWidth = (): number => {
    const container = scrollRef.current;
    if (!container) return 340;
    const firstCard = container.firstElementChild as HTMLElement | null;
    if (!firstCard) return container.clientWidth;
    return firstCard.getBoundingClientRect().width + 16;
  };

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container || featuredCampaigns.length === 0) return;
    const step = getStepWidth();
    const newIndex = Math.round(container.scrollLeft / step);
    const clamped = Math.max(
      0,
      Math.min(featuredCampaigns.length - 1, newIndex)
    );
    if (clamped !== activeIndex) {
      setActiveIndex(clamped);
    }
  };

  const scrollToCard = (index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const step = getStepWidth();
    container.scrollTo({
      left: index * step,
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  const handleRetry = () => {
    setStatus("loading");
    setTimeout(() => {
      setStatus("ready");
    }, 350);
  };

  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className={LANDING_CONTAINER_CLASS}>
        {/* Header: Judul & Lihat semua */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#013394]">
              Campaign Terkini
            </span>
            <h2 className="mt-1 text-[26px] sm:text-[36px] font-bold text-[#013394] leading-[1.2]">
              Menunggu uluran tangan
            </h2>
          </div>
          <Link
            href="/campaign"
            className="text-sm font-semibold text-[#013394] hover:underline shrink-0 pb-1"
          >
            Lihat semua
          </Link>
        </div>

        {/* State: Loading (Skeleton 3 kartu) */}
        {status === "loading" && (
          <div className="mt-6 flex gap-4 overflow-hidden">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="w-[84%] sm:w-[340px] lg:w-[360px] shrink-0 bg-white border border-[#D5E3F5] rounded-[20px] overflow-hidden animate-pulse"
              >
                <div className="aspect-[16/10] w-full bg-[#EAF3FC]" />
                <div className="p-4 sm:p-5 space-y-3">
                  <div className="h-5 w-3/4 bg-[#EAF3FC] rounded" />
                  <div className="h-3.5 w-1/2 bg-[#EAF3FC] rounded" />
                  <div className="h-2 w-full bg-[#EAF3FC] rounded-full mt-3" />
                  <div className="h-10 w-full bg-[#EAF3FC] rounded-full mt-4" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* State: Error */}
        {status === "error" && (
          <div className="mt-6 bg-[#F7FAFE] border border-[#D5E3F5] rounded-[20px] p-8 text-center">
            <p className="text-base font-semibold text-[#12233F]">
              Campaign belum bisa dimuat
            </p>
            <button
              type="button"
              onClick={handleRetry}
              className="mt-4 inline-flex items-center justify-center bg-[#013394] hover:bg-[#012773] text-white font-semibold text-sm px-6 py-2.5 rounded-full transition-colors"
            >
              Coba lagi
            </button>
          </div>
        )}

        {/* State: Empty */}
        {status === "ready" && featuredCampaigns.length === 0 && (
          <div className="mt-6 bg-[#F7FAFE] border border-[#D5E3F5] rounded-[20px] p-8 text-center">
            <p className="text-base font-semibold text-[#3A4B66]">
              Belum ada campaign aktif
            </p>
          </div>
        )}

        {/* State: Ready (Carousel 3 Kartu) */}
        {status === "ready" && featuredCampaigns.length > 0 && (
          <>
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              className="mt-6 flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0"
            >
              {featuredCampaigns.map((item) => {
                const percentage = Math.min(
                  100,
                  Math.round((item.collectedAmount / item.targetAmount) * 100)
                );

                return (
                  <article
                    key={item.id}
                    className="w-[82%] sm:w-[340px] lg:w-[360px] shrink-0 snap-start bg-white border border-[#D5E3F5] rounded-[20px] overflow-hidden shadow-suara-card hover:border-[#3DABFA] hover:shadow-suara-sm transition-all flex flex-col"
                  >
                    <Link
                      href={`/campaign/${item.id}`}
                      className="flex flex-col flex-1 group"
                    >
                      {/* Foto Campaign */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAF3FC]">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className={`object-cover object-center transition-transform duration-300 group-hover:scale-105 ${
                            item.image.endsWith("bu-siti.jpg")
                              ? "scale-[1.03]"
                              : ""
                          }`}
                          sizes="(max-width: 640px) 82vw, 360px"
                        />
                      </div>

                      {/* Info Campaign */}
                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-bold text-[#013394] text-[17px] leading-snug group-hover:underline">
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#3A4B66] mt-0.5">
                            {item.location}
                          </p>
                        </div>

                        <div className="mt-3.5 space-y-1.5">
                          <div className="text-xs leading-snug">
                            <span className="font-bold text-[#013394]">
                              {formatRupiah(item.collectedAmount)}
                            </span>{" "}
                            <span className="text-[#3A4B66]">
                              dari {formatRupiah(item.targetAmount)}
                            </span>
                          </div>

                          <div className="w-full h-2 bg-[#EAF3FC] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#013394] rounded-full transition-all duration-500"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>

                          <p className="text-xs text-[#3A4B66] pt-0.5">
                            {item.daysLeft} hari lagi
                          </p>
                        </div>
                      </div>
                    </Link>

                    {/* Tombol Bantu */}
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5">
                      <Link
                        href={`/campaign/${item.id}`}
                        className="block w-full text-center border-[1.5px] border-[#013394] text-[#013394] hover:bg-[#013394] hover:text-white font-semibold text-sm py-2.5 px-4 rounded-full transition-colors"
                      >
                        Bantu {item.ownerName}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Indikator PageDots */}
            <div className="mt-4 flex items-center justify-center lg:justify-start gap-1.5">
              {featuredCampaigns.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToCard(idx)}
                  aria-label={`Lihat campaign ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeIndex === idx
                      ? "w-6 bg-[#013394]"
                      : "w-1.5 bg-[#D5E3F5] hover:bg-[#3DABFA]"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
