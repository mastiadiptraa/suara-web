import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

export const metadata: Metadata = {
  title: "SUARA — Bantu Usaha Bangkit, Lanjutkan Kebaikan",
  description:
    "Platform crowdfunding hibah untuk pemulihan usaha kecil terdampak bencana.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className="h-full antialiased scroll-smooth"
    >
      <body className="min-h-full flex flex-col bg-[#F7FAFE] text-[#12233F]">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}