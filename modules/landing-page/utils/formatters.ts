export const LANDING_CONTAINER_CLASS =
  "w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-24";

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace(/\s+/g, "");
}
