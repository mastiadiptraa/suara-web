"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Campaign } from "@/context/AppContext";
import type { CampaignLoadStatus } from "@/modules/landing-page/types";

interface CampaignCarouselProps {
  campaigns: Campaign[];
  loadStatus: CampaignLoadStatus;
  onRetry: () => void;
  onResetSimulation?: () => void;
}

function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString("id-ID")}`;
}

/**
 * Section Campaign Terkini persis mengikuti mo1-landing-page.html,
 * lengkap dengan state Loading, Empty, Error, dan Success.
 */
export default function CampaignCarousel({
  campaigns,
  loadStatus,
  onRetry,
  onResetSimulation,
}: CampaignCarouselProps) {
  const [resetDone, setResetDone] = useState(false);

  const handleResetClick = () => {
    if (!onResetSimulation) return;
    onResetSimulation();
    setResetDone(true);
    window.setTimeout(() => setResetDone(false), 2000);
  };
  return (
    <section id="campaign" className="section-campaign">
      <div className="lp-container">
        <div className="campaign-header">
          <h2 className="section-title-blue">Menunggu uluran tangan</h2>
          <Link href="/campaign" className="lp-btn lp-btn-outline-dark">
            Lihat semua
          </Link>
        </div>

        {/* Loading State */}
        {loadStatus === "loading" && (
          <div className="campaign-grid">
            {[0, 1, 2].map((idx) => (
              <div key={idx} className="campaign-card animate-pulse">
                <div className="campaign-img-wrap bg-[#E2E8F0]" />
                <div className="campaign-body">
                  <div className="mb-2 h-3 w-24 rounded bg-[#E2E8F0]" />
                  <div className="mb-2 h-5 w-3/4 rounded bg-[#E2E8F0]" />
                  <div className="mb-4 h-3 w-1/2 rounded bg-[#E2E8F0]" />
                  <div className="mb-5 h-2 w-full rounded-full bg-[#E2E8F0]" />
                  <div className="h-11 w-full rounded-full bg-[#E2E8F0]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {loadStatus === "error" && (
          <div className="rounded-[20px] border border-[#E2E8F0] bg-white p-8 text-center">
            <p className="text-base font-semibold text-[#0F172A]">
              Campaign belum bisa dimuat
            </p>
            <p className="mt-1 text-sm text-[#64748B]">
              Periksa koneksi internetmu lalu coba muat ulang daftar campaign.
            </p>
            <button
              type="button"
              onClick={onRetry}
              className="lp-btn lp-btn-blue-full mt-4 max-w-xs"
            >
              Coba lagi
            </button>
          </div>
        )}

        {/* Empty State */}
        {loadStatus === "success" && campaigns.length === 0 && (
          <div className="rounded-[20px] border border-[#E2E8F0] bg-white p-8 text-center">
            <p className="text-base font-semibold text-[#0F172A]">
              Belum ada campaign aktif
            </p>
            <p className="mt-1 text-sm text-[#64748B]">
              Campaign terverifikasi akan tampil di sini setelah siap dibuka.
            </p>
          </div>
        )}

        {/* Success State */}
        {loadStatus === "success" && campaigns.length > 0 && (
          <div className="campaign-grid">
            {campaigns.map((campaign) => {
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
                <article key={campaign.id} className="campaign-card">
                  <Link
                    href={`/campaign/${campaign.id}`}
                    className="campaign-img-wrap block"
                  >
                    <Image
                      src={campaign.image}
                      alt={campaign.title}
                      fill
                      sizes="(max-width: 992px) 100vw, 33vw"
                      className="campaign-img"
                    />
                  </Link>

                  <div className="campaign-body">
                    <div className="campaign-tag">
                      {campaign.category} &middot; {campaign.region}
                    </div>

                    <Link
                      href={`/campaign/${campaign.id}`}
                      className="campaign-title"
                    >
                      {campaign.title}
                    </Link>

                    <div className="campaign-location">{campaign.location}</div>

                    <div className="campaign-funding">
                      <strong>{formatRupiah(campaign.collectedAmount)}</strong>{" "}
                      <span>dari {formatRupiah(campaign.targetAmount)}</span>
                    </div>

                    <div
                      className="progress-track"
                      role="progressbar"
                      aria-valuenow={progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`Progres donasi ${campaign.title}`}
                    >
                      <div
                        className="progress-fill"
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    <div className="campaign-meta">
                      <span>{progress}% terkumpul</span>
                      <span>{campaign.daysLeft} hari lagi</span>
                    </div>

                    <Link
                      href={`/campaign/${campaign.id}`}
                      className="lp-btn lp-btn-blue-full"
                    >
                      Bantu {campaign.ownerName}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {onResetSimulation && (
          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={handleResetClick}
              className="rounded-full border border-[#CBD5E1] bg-white px-4 py-1.5 text-xs font-semibold text-[#64748B] transition-colors hover:border-[#0D3894] hover:text-[#0D3894]"
            >
              {resetDone ? "Simulasi direset ✓" : "Reset Simulasi"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
