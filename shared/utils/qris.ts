import QRCode from "qrcode";

const DEFAULT_NMID = "ID102938475612";

function tlv(tag: string, value: string): string {
  const len = String(value.length).padStart(2, "0");
  return `${tag}${len}${value}`;
}

/**
 * Computes standard EMVCo QRIS CRC-16/CCITT-FALSE checksum (hex, 4 chars uppercase).
 */
export function computeCrc16Ccitt(payloadWith6304: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payloadWith6304.length; i++) {
    crc ^= payloadWith6304.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

function parseTopLevelTlv(qris: string): { tag: string; value: string }[] | null {
  const tags: { tag: string; value: string }[] = [];
  let i = 0;
  while (i < qris.length) {
    if (i + 4 > qris.length) return null;
    const tag = qris.slice(i, i + 2);
    const len = Number.parseInt(qris.slice(i + 2, i + 4), 10);
    if (!Number.isFinite(len) || len < 0 || i + 4 + len > qris.length) {
      return null;
    }
    const value = qris.slice(i + 4, i + 4 + len);
    tags.push({ tag, value });
    i += 4 + len;
  }
  return tags;
}

/**
 * Injects dynamic nominal amount (Tag 54) and refreshes CRC-16 (Tag 63)
 * on an existing static merchant QRIS payload.
 */
export function makeDynamicQris(staticQris: string, amount: number): string | null {
  const trimmed = staticQris.trim();
  const parsed = parseTopLevelTlv(trimmed);
  if (!parsed || parsed.length === 0) return null;

  const roundedAmount = Math.max(1000, Math.round(amount));
  const filtered = parsed.filter((item) => item.tag !== "63" && item.tag !== "54");

  const updated: { tag: string; value: string }[] = [];
  let insertedAmount = false;

  for (const item of filtered) {
    if (item.tag === "01") {
      updated.push({ tag: "01", value: "12" }); // Dynamic QR with locked amount
      continue;
    }
    if (!insertedAmount && item.tag > "54") {
      updated.push({ tag: "54", value: String(roundedAmount) });
      insertedAmount = true;
    }
    updated.push(item);
  }

  if (!insertedAmount) {
    updated.push({ tag: "54", value: String(roundedAmount) });
  }

  const body = updated.map((item) => tlv(item.tag, item.value)).join("");
  const withCrcTag = `${body}6304`;
  return `${withCrcTag}${computeCrc16Ccitt(withCrcTag)}`;
}

/**
 * Builds a valid EMVCo QRIS payload. If NEXT_PUBLIC_QRIS_STATIC is provided,
 * it converts that real merchant QRIS string into a dynamic nominal QRIS;
 * otherwise it constructs a standards-compliant demo EMVCo QRIS payload.
 */
export function buildQrisPayload(params: {
  amount: number;
  campaignId: string;
  nmid?: string;
}): string {
  const configuredStatic = process.env.NEXT_PUBLIC_QRIS_STATIC;
  if (configuredStatic) {
    const dynamicReal = makeDynamicQris(configuredStatic, params.amount);
    if (dynamicReal) return dynamicReal;
  }

  const nmid = params.nmid || DEFAULT_NMID;
  const roundedAmount = Math.max(1000, Math.round(params.amount));
  const merchantAccount26 =
    tlv("00", "ID.CO.QRIS.WWW") +
    tlv("01", "936009143102938475") +
    tlv("02", nmid) +
    tlv("03", "UMI");
  const national51 =
    tlv("00", "ID.CO.QRIS.WWW") + tlv("02", nmid) + tlv("03", "UMI");
  const cleanRef = `SUARA-${params.campaignId}`
    .replace(/[^A-Za-z0-9-]/g, "")
    .slice(0, 25);

  const body = [
    tlv("00", "01"),
    tlv("01", "12"),
    tlv("26", merchantAccount26),
    tlv("51", national51),
    tlv("52", "8398"),
    tlv("53", "360"),
    tlv("54", String(roundedAmount)),
    tlv("58", "ID"),
    tlv("59", "SUARA INDONESIA"),
    tlv("60", "JAKARTA"),
    tlv("61", "10110"),
    tlv("62", tlv("01", cleanRef || "SUARADONASI")),
  ].join("");

  const withCrcPrefix = `${body}6304`;
  return `${withCrcPrefix}${computeCrc16Ccitt(withCrcPrefix)}`;
}

/**
 * Generates a high-contrast PNG DataURL QR code ready to scan on phones.
 */
export async function generateQrDataUrl(payload: string): Promise<string> {
  return QRCode.toDataURL(payload, {
    errorCorrectionLevel: "M",
    margin: 3,
    width: 320,
    color: {
      dark: "#000000",
      light: "#FFFFFF",
    },
  });
}
