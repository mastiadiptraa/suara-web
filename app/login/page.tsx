import { Suspense } from "react";
import LoginDonatur from "@/components/auth/LoginDonatur";

export const metadata = {
  title: "Masuk ke SUARA",
  description: "Masuk ke akun SUARA dengan email atau nomor ponsel terdaftar.",
};

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7FAFE]" />}>
      <LoginDonatur />
    </Suspense>
  );
}
