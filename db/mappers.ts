import type {
  Campaign as PrismaCampaign,
  Donation as PrismaDonation,
  Voucher as PrismaVoucher,
  RecipientUpdate as PrismaRecipientUpdate,
  RecipientUpdatePhoto as PrismaRecipientUpdatePhoto,
  RecipientDraft as PrismaRecipientDraft,
  RecipientDraftPhoto as PrismaRecipientDraftPhoto,
  KycSubmission as PrismaKycSubmission,
} from "@prisma/client";
import type { UploadedPhoto } from "@/shared/utils/imageUpload";
import type {
  Campaign,
  DonationItem,
  Voucher,
  RecipientUpdate,
  RecipientDraft,
  UpdateTypeOption,
  UpdateStatus,
} from "@/context/AppContext";

export function mapCampaign(row: PrismaCampaign): Campaign {
  const validCategories = [
    "Warung",
    "Pertanian",
    "Perikanan",
    "Jasa",
    "Kerajinan",
  ] as const;
  const category = validCategories.includes(
    row.category as (typeof validCategories)[number]
  )
    ? (row.category as Campaign["category"])
    : "Warung";

  return {
    id: row.id,
    title: row.title,
    category,
    region: row.region,
    location: row.location,
    collectedAmount: row.collectedAmount,
    targetAmount: row.targetAmount,
    daysLeft: row.daysLeft,
    image: row.image,
    ownerName: row.ownerName,
    ownerRole: row.ownerRole,
    businessCondition: row.businessCondition,
    fundNeeds: row.fundNeeds,
    isCompleted: row.isCompleted,
    isEnded: row.isEnded,
  };
}

export function mapDonation(
  row: PrismaDonation & { campaign: Pick<PrismaCampaign, "title" | "image"> }
): DonationItem {
  const method =
    row.method === "E-wallet" || row.method === "Virtual account"
      ? row.method
      : "QRIS";
  const status = row.status === "Direfund" ? "Direfund" : "Berhasil";

  return {
    id: row.id,
    campaignId: row.campaignId,
    campaignTitle: row.campaign.title,
    campaignImage: row.campaign.image,
    amount: row.amount,
    method,
    date: row.displayDate,
    status,
  };
}

export function mapVoucher(row: PrismaVoucher): Voucher {
  const validStatuses = [
    "Tersedia",
    "Dipakai",
    "Kedaluwarsa",
    "Ditawarkan",
  ] as const;
  const status = validStatuses.includes(
    row.status as (typeof validStatuses)[number]
  )
    ? (row.status as Voucher["status"])
    : "Tersedia";

  return {
    id: row.id,
    title: row.title,
    partnerName: row.partnerName,
    validUntil: row.validUntil,
    status,
    code: row.code,
    terms: row.terms,
  };
}

function mapUpdateType(value: string): UpdateTypeOption {
  if (value === "Usaha mulai beroperasi" || value === "Usaha pulih") {
    return value;
  }
  return "Perkembangan usaha";
}

function mapUpdateStatus(value: string): UpdateStatus {
  if (value === "Ditampilkan" || value === "Perlu diperbaiki") {
    return value;
  }
  return "Menunggu tinjauan";
}

export function mapRecipientUpdate(
  row: PrismaRecipientUpdate & { photos: PrismaRecipientUpdatePhoto[] }
): RecipientUpdate {
  return {
    id: row.id,
    campaignId: row.campaignId,
    updateType: mapUpdateType(row.updateType),
    stage: row.stage,
    caption: row.caption,
    photoDate: row.photoDate ?? undefined,
    photos: [...row.photos]
      .sort((a, b) => a.orderIndex - b.orderIndex)
      .map((p) => ({
        id: p.id,
        name: p.name,
        size: p.size,
        type: p.mimeType,
        dataUrl: p.dataUrl,
      })),
    hasPeopleConsent: row.hasPeopleConsent,
    status: mapUpdateStatus(row.status),
    reviewNote: row.reviewNote ?? undefined,
    createdAt: row.displayDate,
  };
}

export function mapRecipientDraft(
  row: PrismaRecipientDraft & { photos: PrismaRecipientDraftPhoto[] }
): RecipientDraft {
  return {
    id: row.id,
    campaignId: row.campaignId,
    updateType: mapUpdateType(row.updateType),
    stage: row.stage,
    caption: row.caption,
    photoDate: row.photoDate,
    photos: [...row.photos]
      .sort((a, b) => a.orderIndex - b.orderIndex)
      .map((p) => ({
        id: p.id,
        name: p.name,
        size: p.size,
        type: p.mimeType,
        dataUrl: p.dataUrl,
      })),
    hasPeopleConsent: row.hasPeopleConsent,
    updatedAt: row.displayDate,
  };
}

function safeParsePhoto(raw: string | null): UploadedPhoto | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as UploadedPhoto;
  } catch {
    return null;
  }
}

export function mapKycSubmission(row: PrismaKycSubmission) {
  return {
    view: row.status,
    fullName: row.fullName,
    nik: row.nik,
    ktpFile: safeParsePhoto(row.ktpFileJson),
    selfieFile: safeParsePhoto(row.selfieFileJson),
    disasterLetterUrl: row.disasterLetterUrl || null,
    businessName: row.businessName,
    businessType: row.businessType,
    businessAddress: row.businessAddress,
    businessCondition: row.businessCondition,
    businessPhoto: safeParsePhoto(row.businessPhotoJson),
    nib: row.nib || "",
    bank: row.bank,
    accountNumber: row.accountNumber,
    accountHolder: row.accountHolder,
    agreeTerms: row.agreeTerms,
    agreeDocumentation: row.agreeDocumentation,
  };
}
