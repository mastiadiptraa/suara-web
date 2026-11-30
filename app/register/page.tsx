import { Suspense } from "react";
import RegisterDonatur from "@/components/auth/RegisterDonatur";

export const metadata = {
  title: "Daftar Akun Donatur — SUARA",
  description: "Daftar akun donatur SUARA untuk mencatat donasi, level, dan pembaruan dampak.",
};

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7FAFE]" />}>
      <RegisterDonatur />
    </Suspense>
  );
}
