import { Suspense } from "react";
import KycPenerima from "@/components/auth/KycPenerima";

export const metadata = {
  title: "Verifikasi KYC Penerima Manfaat — SUARA",
  description: "Verifikasi identitas dan usahamu untuk mengajukan campaign pemulihan di SUARA.",
};

export default function KycPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7FAFE]" />}>
      <KycPenerima />
    </Suspense>
  );
}
