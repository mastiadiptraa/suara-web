import React from "react";
import Link from "next/link";
import Image from "next/image";

interface LogoProps {
  variant?: "default" | "white" | "icon-only";
  size?: "sm" | "md" | "lg";
  withTagline?: boolean;
  className?: string;
}

export default function Logo({
  variant = "default",
  size = "md",
  withTagline = false,
  className = "",
}: LogoProps) {
  const isWhite = variant === "white";
  const iconOnly = variant === "icon-only";

  const sizeClasses = {
    sm: "h-8 w-auto",
    md: "h-10 w-auto",
    lg: "h-14 w-auto",
  };

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 transition-opacity hover:opacity-90 ${className}`}
      aria-label="SUARA - Beranda"
    >
      <div className={`relative flex items-center ${isWhite ? "brightness-0 invert" : ""}`}>
        <Image
          src="/images/LOGO.png"
          alt="Logo SUARA"
          width={withTagline ? 180 : 130}
          height={withTagline ? 60 : 45}
          className={`${sizeClasses[size]} object-contain ${iconOnly ? "max-w-[40px] overflow-hidden" : ""}`}
          priority
        />
      </div>
    </Link>
  );
}
