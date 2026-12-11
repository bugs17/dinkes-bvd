import { readFile } from "node:fs/promises"
import path from "node:path"

const JENIS = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xls: "application/vnd.ms-excel",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ppt: "application/vnd.ms-powerpoint",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  zip: "application/zip",
  rtf: "application/rtf",
  txt: "text/plain",
  csv: "text/csv",
  odt: "application/vnd.oasis.opendocument.text",
  ods: "application/vnd.oasis.opendocument.spreadsheet",
}

export async function GET(_request, { params }) {
  const { nama } = await params
  if (!nama || nama.includes("..") || nama.includes("/") || nama.includes("\\")) {
    return new Response("Tidak ditemukan", { status: 404 })
  }

  try {
    const data = await readFile(
      path.join(process.cwd(), "uploads", "unduhan", nama)
    )
    const ekstensi = nama.split(".").pop()?.toLowerCase() ?? ""
    return new Response(data, {
      headers: {
        "Content-Type": JENIS[ekstensi] || "application/octet-stream",
        "Content-Disposition": `attachment; filename="${nama}"`,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    })
  } catch {
    return new Response("Tidak ditemukan", { status: 404 })
  }
}
