"use client";

import React, { useRef } from "react";

interface OtpInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  hasError?: boolean;
  disabled?: boolean;
}

export default function OtpInput({
  value,
  onChange,
  hasError = false,
  disabled = false,
}: OtpInputProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const val = e.target.value.replace(/\D/g, "");
    if (!val) {
      const newOtp = [...value];
      newOtp[index] = "";
      onChange(newOtp);
      return;
    }

    // If pasted multiple digits
    if (val.length > 1) {
      const newOtp = [...value];
      const digits = val.slice(0, 6).split("");
      digits.forEach((d, i) => {
        if (index + i < 6) {
          newOtp[index + i] = d;
        }
      });
      onChange(newOtp);
      const nextFocus = Math.min(index + digits.length, 5);
      inputRefs.current[nextFocus]?.focus();
      return;
    }

    const newOtp = [...value];
    newOtp[index] = val;
    onChange(newOtp);

    // Auto advance to next box
    if (index < 5 && val) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !value[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text/plain").replace(/\D/g, "").slice(0, 6);
    if (!pastedData) return;

    const newOtp = [...value];
    pastedData.split("").forEach((char, i) => {
      newOtp[i] = char;
    });
    onChange(newOtp);
    const lastFilled = Math.min(pastedData.length, 5);
    inputRefs.current[lastFilled]?.focus();
  };

  return (
    <div className="grid grid-cols-6 gap-1.5 sm:gap-2.5 py-2">
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <input
          key={index}
          ref={(el) => {
            inputRefs.current[index] = el;
          }}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={1}
          value={value[index] || ""}
          disabled={disabled}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onPaste={index === 0 ? handlePaste : undefined}
          className={`w-full min-w-0 h-12 sm:h-14 text-center text-lg sm:text-2xl font-bold rounded-[12px] sm:rounded-[14px] border-2 transition-all outline-none ${
            hasError
              ? "border-[#C5221F] text-[#C5221F] bg-red-50/40 focus:ring-2 focus:ring-[#C5221F]/20"
              : value[index]
              ? "border-[#013394] text-[#013394] bg-white shadow-sm"
              : "border-[#D5E3F5] text-[#12233F] bg-white hover:border-[#3DABFA] focus:border-[#013394] focus:ring-2 focus:ring-[#013394]/15"
          }`}
          aria-label={`Digit OTP ke-${index + 1}`}
        />
      ))}
    </div>
  );
}
