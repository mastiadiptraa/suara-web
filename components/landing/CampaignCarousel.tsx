"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface CampaignItem {
  id: string;
  name: string;
  location: string;
  image: string;
  collected: number;
  target: number;
  daysLeft: number;
  recipientName: string;
}

export default function CampaignCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const campaigns: CampaignItem[] = [
    {
      id: "bu-siti",
      name: "Warung Sembako Bu Siti",
      location: "Aceh Tamiang, Aceh",
      image: "/images/bu-siti.jpg",
      collected: 13450000,
      target: 21100000,
      daysLeft: 18,
      recipientName: "Bu Siti",
    },
    {
      id: "pak-karto",
      name: "Sawah Padi Pak Karto",
      location: "Agam, Sumatera Barat",
      image: "/images/pak-joko.svg",
      collected: 4900000,
      target: 15800000,
      daysLeft: 25,
      recipientName: "Pak Karto",
    },
    {
      id: "perahu-darma",
      name: "Perahu Jaring Nelayan Darma",
      location: "Donggala, Sulawesi Tengah",
      image: "/images/pak-syamsul.svg",
      collected: 8750000,
      target: 18000000,
      daysLeft: 12,
      recipientName: "Pak Darma",
    },
  ];

  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    })
      .format(amount)
      .replace(/\s+/g, "");
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    const newIndex = Math.round(scrollLeft / clientWidth);
    if (newIndex !== activeIndex && newIndex >= 0 && newIndex < campaigns.length) {
      setActiveIndex(newIndex);
    }
  };

  const scrollToCard = (index: number) => {
    if (!scrollRef.current) return;
    const cardWidth = scrollRef.current.clientWidth;
    scrollRef.current.scrollTo({
      left: index * cardWidth,
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  return (
    <section className="py-8 sm:py-12">
      <div className="flex flex-col gap-4">
        {/* Header with Title and 'Lihat semua' */}
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#013394]">
              Campaign Terkini
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#013394] mt-0.5">
              Menunggu uluran tangan
            </h2>
          </div>
          <Link
            href="/campaign"
            className="text-sm font-semibold text-[#013394] hover:underline flex items-center gap-1 shrink-0 pb-1"
          >
            Lihat semua
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Carousel Container */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-3 pt-1 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {campaigns.map((item) => {
            const percentage = Math.min(
              100,
              Math.round((item.collected / item.target) * 100)
            );

            return (
              <div
                key={item.id}
                className="w-[88%] sm:w-[320px] md:w-[340px] shrink-0 snap-start bg-white border border-[#D5E3F5] rounded-[24px] overflow-hidden shadow-suara-card flex flex-col transition-all hover:border-[#3DABFA] hover:shadow-suara-sm"
              >
                {/* Campaign Image */}
                <Link
                  href={`/campaign/${item.id}`}
                  className="relative aspect-[16/10] w-full block overflow-hidden bg-slate-100"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover object-center transition-transform duration-300 hover:scale-105"
                    sizes="(max-width: 768px) 85vw, 340px"
                  />
                </Link>

                {/* Card Content */}
                <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3">
                  <div>
                    <Link
                      href={`/campaign/${item.id}`}
                      className="block group"
                    >
                      <h3 className="font-bold text-[#12233F] text-lg leading-snug group-hover:text-[#013394] transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#3A4B66] mt-0.5">
                        {item.location}
                      </p>
                    </Link>

                    {/* Progress Bar & Amount */}
                    <div className="mt-3 space-y-1.5">
                      <div className="flex justify-between items-baseline text-xs">
                        <span className="font-bold text-[#12233F]">
                          {formatRupiah(item.collected)}
                        </span>
                        <span className="text-[#3A4B66]">
                          dari {formatRupiah(item.target)}
                        </span>
                      </div>

                      {/* Progress Line */}
                      <div className="w-full h-2 bg-[#EAF3FC] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#013394] rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>

                      <div className="flex justify-between items-center text-xs text-[#3A4B66] pt-0.5">
                        <span className="font-semibold text-[#013394]">
                          {percentage}% tercapai
                        </span>
                        <span>{item.daysLeft} hari lagi</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <Link
                    href={`/campaign/${item.id}`}
                    className="mt-1 w-full text-center border-2 border-[#013394] text-[#013394] hover:bg-[#013394] hover:text-white font-semibold text-sm py-2.5 px-4 rounded-full transition-all active:scale-[0.98]"
                  >
                    Bantu {item.recipientName}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Page Dots Indicator */}
        <div className="flex items-center justify-center gap-2 pt-1">
          {campaigns.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToCard(idx)}
              aria-label={`Lihat campaign ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === idx
                  ? "w-6 bg-[#013394]"
                  : "w-2 bg-[#D5E3F5] hover:bg-[#3DABFA]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
