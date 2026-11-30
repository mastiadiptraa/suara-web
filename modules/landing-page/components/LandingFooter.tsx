import React from "react";
import { LANDING_CONTAINER_CLASS } from "../utils/formatters";
import SuaraLogo from "./SuaraLogo";

export default function LandingFooter() {
  return (
    <footer className="w-full bg-[#0A1730] text-white py-10 sm:py-12">
      <div
        className={`${LANDING_CONTAINER_CLASS} flex flex-col items-start gap-2.5`}
      >
        <SuaraLogo variant="white" />

        <p className="text-sm text-white/95 font-medium mt-1">
          Bantu usaha bangkit, lanjutkan kebaikan.
        </p>

        <p className="text-xs text-white/70 leading-relaxed">
          Nama, foto, dan angka campaign adalah data ilustrasi.
        </p>
      </div>
    </footer>
  );
}
