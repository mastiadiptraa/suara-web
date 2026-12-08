import { z } from "zod";

export const uploadedPhotoSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  size: z.number().nonnegative(),
  type: z.string().min(1),
  dataUrl: z.string().min(1),
});

export const authPurposeSchema = z.enum([
  "login",
  "register_donatur",
  "register_penerima",
]);

export const requestOtpSchema = z.object({
  identifier: z.string().trim().min(3, "Email atau nomor ponsel wajib diisi"),
  purpose: authPurposeSchema.default("login"),
  name: z.string().trim().optional(),
});

export const verifyOtpSchema = z.object({
  identifier: z.string().trim().min(3, "Email atau nomor ponsel wajib diisi"),
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Kode OTP harus 6 digit angka"),
  purpose: authPurposeSchema.default("login"),
  name: z.string().trim().optional(),
  phone: z.string().trim().optional(),
  email: z.string().trim().optional(),
});

export const demoLoginSchema = z.object({
  role: z.enum(["donatur", "penerima"]).default("donatur"),
});

export const createDonationSchema = z.object({
  campaignId: z.string().trim().min(1, "Campaign wajib dipilih"),
  amount: z
    .number()
    .int()
    .min(1000, "Nominal minimal Rp1.000")
    .max(500000000, "Nominal melebihi batas transaksi"),
  method: z.enum(["QRIS", "E-wallet", "Virtual account"]),
});

export const kycSaveSchema = z.object({
  view: z.string().trim().min(1),
  fullName: z.string().default(""),
  nik: z.string().default(""),
  ktpFile: uploadedPhotoSchema.nullable().default(null),
  selfieFile: uploadedPhotoSchema.nullable().default(null),
  disasterLetterUrl: z.string().nullable().optional().default(null),
  businessName: z.string().default(""),
  businessType: z.string().default(""),
  businessAddress: z.string().default(""),
  businessCondition: z.string().default(""),
  businessPhoto: uploadedPhotoSchema.nullable().default(null),
  nib: z.string().default(""),
  bank: z.string().default(""),
  accountNumber: z.string().default(""),
  accountHolder: z.string().default(""),
  agreeTerms: z.boolean().default(false),
  agreeDocumentation: z.boolean().default(false),
  isFinalSubmit: z.boolean().optional(),
});

export const createRecipientUpdateSchema = z.object({
  campaignId: z.string().trim().min(1),
  updateType: z.enum([
    "Usaha mulai beroperasi",
    "Perkembangan usaha",
    "Usaha pulih",
  ]),
  stage: z.string().trim().min(1),
  caption: z.string().trim().min(1, "Keterangan foto wajib diisi"),
  photoDate: z.string().optional(),
  photos: z.array(uploadedPhotoSchema).min(1, "Unggah minimal 1 foto").max(5),
  hasPeopleConsent: z.boolean().refine((v) => v === true, {
    message: "Persetujuan penayangan foto wajib dicentang",
  }),
  draftId: z.string().optional(),
});

export const saveRecipientDraftSchema = z.object({
  id: z.string().optional(),
  campaignId: z.string().trim().min(1),
  updateType: z.enum([
    "Usaha mulai beroperasi",
    "Perkembangan usaha",
    "Usaha pulih",
  ]),
  stage: z.string().trim().min(1),
  caption: z.string().default(""),
  photoDate: z.string().default(""),
  photos: z.array(uploadedPhotoSchema).max(5).default([]),
  hasPeopleConsent: z.boolean().default(true),
});

export const voucherActionSchema = z.object({
  action: z.enum(["accept", "reject"]),
});
