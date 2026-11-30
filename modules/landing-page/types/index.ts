export type CampaignLoadStatus = "idle" | "loading" | "error" | "success";

export interface StepItem {
  id: string;
  title: string;
  description: string;
  icon: "heart" | "store" | "trending-up";
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface TrustItem {
  id: string;
  title: string;
  description: string;
  icon: "eye" | "file-check" | "shield-check";
}

export interface FeatureItem {
  id: "jelajahi" | "donasi" | "impact-tracker";
  title: string;
  description: string;
  icon: "search" | "wallet" | "bar-chart";
  requiresAuth: boolean;
  href: string;
}
