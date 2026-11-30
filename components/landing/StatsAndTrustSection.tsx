import React from "react";

export default function StatsAndTrustSection() {
  const stats = [
    { value: "4", label: "campaign aktif" },
    { value: "4", label: "lapis verifikasi" },
    { value: "6", label: "tahap berbukti" },
    { value: "95%", label: "dana untuk penerima" },
  ];

  const trustItems = [
    {
      title: "Dana terbuka",
      description: "5% operasional, 95% untuk penerima.",
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
          />
        </svg>
      ),
    },
    {
      title: "Bukti tiap tahap",
      description: "Foto, nota, dan laporan di setiap perubahan status.",
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
    },
    {
      title: "Izin PUB aktif",
      description: "Tayang setelah 4 lapis verifikasi lulus.",
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-8 sm:py-12 space-y-10">
      {/* 4. Stats Grid Card */}
      <div className="bg-[#013394] rounded-[24px] p-6 sm:p-8 text-white shadow-suara">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white/10 backdrop-blur-sm rounded-[18px] p-4 flex flex-col justify-center items-start border border-white/10"
            >
              <div className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-blue-100/90 font-medium mt-1 leading-snug">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Trust List Section */}
      <div className="space-y-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#013394]">
            Transparansi
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#013394] mt-1">
            Kenapa kamu bisa percaya
          </h2>
        </div>

        <div className="space-y-3">
          {trustItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#D5E3F5] rounded-[20px] p-4 sm:p-5 shadow-suara-card flex items-start gap-4 transition-all hover:border-[#3DABFA]"
            >
              <div className="w-10 h-10 rounded-full bg-[#013394] text-white flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div className="flex flex-col">
                <h3 className="text-base sm:text-lg font-bold text-[#12233F]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#3A4B66] mt-0.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

