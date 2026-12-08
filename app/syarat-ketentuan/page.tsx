import fs from "node:fs";
import path from "node:path";
import React from "react";
import PublicPageShell from "@/modules/landing-page/components/PublicPageShell";
import MarkdownDocument from "@/shared/components/MarkdownDocument";

export const metadata = {
  title: "Syarat & Ketentuan — SUARA",
  description: "Syarat dan Ketentuan penggunaan platform donasi SUARA.",
};

export default function SyaratKetentuanPage() {
  const filePath = path.join(
    process.cwd(),
    "product",
    "syarat-dan-ketentuan",
    "syarat-dan-ketentuan-file.md"
  );
  const content = fs.readFileSync(filePath, "utf-8");

  return (
    <PublicPageShell>
      <section className="mx-auto max-w-4xl px-6 py-10 md:py-14">
        <div className="rounded-[24px] border border-[#D5E3F5] bg-white p-6 shadow-sm md:p-10">
          <MarkdownDocument content={content} />
        </div>
      </section>
    </PublicPageShell>
  );
}
