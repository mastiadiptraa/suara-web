import { Suspense } from "react";
import RegisterPenerima from "@/components/auth/RegisterPenerima";

export const metadata = {
  title: "Daftar Penerima Manfaat — SUARA",
  description: "Buat akun penerima manfaat SUARA untuk mengajukan campaign pemulihan usaha.",
};

export default function DaftarPenerimaPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7FAFE]" />}>
      <RegisterPenerima />
    </Suspense>
  );
}
