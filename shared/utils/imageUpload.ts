export interface UploadedPhoto {
  id: string;
  name: string;
  size: number;
  type: string;
  dataUrl: string;
}

export const MAX_UPLOAD_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB raw image (compressed on client)
export const MAX_PDF_UPLOAD_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB PDF limit for localStorage drafts

const ACCEPTED_IMAGE_EXTENSIONS = [
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".jfif",
  ".bmp",
  ".gif",
  ".heic",
  ".heif",
];

export interface ProcessUploadOptions {
  maxDimension?: number;
  allowPdf?: boolean;
}

/**
 * Formats byte counts into a concise Indonesian-friendly file size label.
 */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(".", ",")} MB`;
}

function isPdfFile(file: File): boolean {
  return (
    file.type.toLowerCase() === "application/pdf" ||
    file.name.toLowerCase().endsWith(".pdf")
  );
}

/**
 * Validates that a File is a supported image (or optional PDF) within size limits.
 */
export function validateImageFile(
  file: File,
  options?: { allowPdf?: boolean }
): string | null {
  const lowerName = file.name.toLowerCase();
  const lowerType = file.type.toLowerCase();

  if (options?.allowPdf && isPdfFile(file)) {
    if (file.size > MAX_PDF_UPLOAD_SIZE_BYTES) {
      return "Ukuran file PDF maksimal 2 MB.";
    }
    return null;
  }

  const isImageMime = lowerType.startsWith("image/");
  const hasValidExt = ACCEPTED_IMAGE_EXTENSIONS.some((ext) =>
    lowerName.endsWith(ext)
  );

  if (!isImageMime && !hasValidExt) {
    return options?.allowPdf
      ? "Format berkas harus JPG, PNG, WEBP, atau PDF."
      : "Format foto harus JPG, PNG, atau WEBP.";
  }

  if (file.size > MAX_UPLOAD_SIZE_BYTES) {
    return "Ukuran foto maksimal 15 MB.";
  }

  return null;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Gagal membaca file berkas."));
      }
    };
    reader.onerror = () => reject(new Error("Gagal membaca file berkas."));
    reader.readAsDataURL(file);
  });
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = () =>
      reject(
        new Error(
          "Format gambar tidak dapat dibaca browser. Gunakan JPG, PNG, WEBP, atau ambil foto langsung."
        )
      );
    img.src = src;
  });
}

/**
 * Reads an image (or optional PDF) file and produces a compact DataURL
 * so mobile camera photos stay fast and fit cleanly in localStorage drafts.
 */
export async function processImageUpload(
  file: File,
  options: number | ProcessUploadOptions = 1000
): Promise<UploadedPhoto> {
  const resolvedOptions: ProcessUploadOptions =
    typeof options === "number" ? { maxDimension: options } : options;
  const maxDimension = resolvedOptions.maxDimension ?? 1000;

  const validationError = validateImageFile(file, {
    allowPdf: resolvedOptions.allowPdf,
  });
  if (validationError) {
    throw new Error(validationError);
  }

  const rawDataUrl = await readFileAsDataUrl(file);

  if (resolvedOptions.allowPdf && isPdfFile(file)) {
    return {
      id: `doc-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: file.name,
      size: file.size,
      type: "application/pdf",
      dataUrl: rawDataUrl,
    };
  }

  const img = await loadImageElement(rawDataUrl);
  let finalDataUrl = rawDataUrl;

  try {
    const ratio = Math.min(1, maxDimension / Math.max(img.width, img.height));
    const targetWidth = Math.max(1, Math.round(img.width * ratio));
    const targetHeight = Math.max(1, Math.round(img.height * ratio));

    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext("2d");

    if (ctx) {
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, targetWidth, targetHeight);
      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
      finalDataUrl = canvas.toDataURL("image/jpeg", 0.78);
    }
  } catch {
    // Fallback to rawDataUrl if canvas export is unavailable
    finalDataUrl = rawDataUrl;
  }

  return {
    id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: file.name,
    size: file.size,
    type: file.type || "image/jpeg",
    dataUrl: finalDataUrl,
  };
}
