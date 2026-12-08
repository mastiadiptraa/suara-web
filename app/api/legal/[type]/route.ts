import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

const LEGAL_FILES: Record<string, { title: string; relativePath: string }> = {
  "syarat-ketentuan": {
    title: "Syarat & Ketentuan SUARA",
    relativePath: "product/syarat-dan-ketentuan/syarat-dan-ketentuan-file.md",
  },
  "kebijakan-privasi": {
    title: "Kebijakan Privasi SUARA",
    relativePath: "product/kebijakan-privasi/kebijakan-privasi-file.md",
  },
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ type: string }> }
) {
  const { type } = await context.params;
  const entry = LEGAL_FILES[type];

  if (!entry) {
    return NextResponse.json(
      { ok: false, error: "Dokumen legal tidak ditemukan." },
      { status: 404 }
    );
  }

  try {
    const filePath = path.join(process.cwd(), entry.relativePath);
    const content = fs.readFileSync(filePath, "utf-8");
    return NextResponse.json({
      ok: true,
      title: entry.title,
      content,
    });
  } catch (err) {
    console.error("[GET /api/legal/[type]] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Gagal membaca dokumen legal." },
      { status: 500 }
    );
  }
}
