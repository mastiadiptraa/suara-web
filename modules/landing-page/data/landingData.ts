import type {
  FeatureItem,
  StatItem,
  StepItem,
  TrustItem,
} from "@/modules/landing-page/types";

export const ABOUT_STEPS: readonly StepItem[] = [
  {
    id: "donate",
    title: "Donate",
    description: "Pilih usaha yang ingin kamu dukung, lalu berdonasi.",
    icon: "heart",
  },
  {
    id: "recover",
    title: "Recover",
    description: "Dana dipakai untuk modal dan kebutuhan pemulihan.",
    icon: "store",
  },
  {
    id: "continue",
    title: "Continue",
    description: "Usaha berjalan lagi dan kebaikan terus berlanjut.",
    icon: "trending-up",
  },
] as const;

export const PLATFORM_STATS: readonly StatItem[] = [
  {
    id: "active-campaigns",
    value: "4",
    label: "campaign aktif",
  },
  {
    id: "verification-layers",
    value: "4",
    label: "lapis verifikasi",
  },
  {
    id: "verified-stages",
    value: "6",
    label: "tahap terbukti",
  },
  {
    id: "recipient-allocation",
    value: "95%",
    label: "dana untuk penerima",
  },
] as const;

export const TRUST_ITEMS: readonly TrustItem[] = [
  {
    id: "open-funds",
    title: "Dana terbuka",
    description: "5% operasional, 95% untuk penerima.",
    icon: "eye",
  },
  {
    id: "stage-proof",
    title: "Bukti tiap tahap",
    description: "Foto, nota, dan laporan di setiap perubahan status.",
    icon: "file-check",
  },
  {
    id: "active-pub",
    title: "Izin PUB aktif",
    description: "Tayang setelah 4 lapis verifikasi lulus.",
    icon: "shield-check",
  },
] as const;

export const MAIN_FEATURES: readonly FeatureItem[] = [
  {
    id: "jelajahi",
    title: "Jelajahi Campaign",
    description: "Cari usaha berdasarkan jenis dan wilayah.",
    icon: "search",
    requiresAuth: false,
    href: "/campaign",
  },
  {
    id: "donasi",
    title: "Donasi",
    description: "Pilih nominal, setujui, bayar dengan QRIS atau e-wallet.",
    icon: "wallet",
    requiresAuth: true,
    href: "/campaign",
  },
  {
    id: "impact-tracker",
    title: "Impact Tracker",
    description: "Pantau enam tahap pemulihan, lengkap dengan bukti.",
    icon: "bar-chart",
    requiresAuth: true,
    href: "/impact-tracker",
  },
] as const;
