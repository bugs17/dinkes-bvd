import { readFile } from "node:fs/promises"
import path from "node:path"

const JENIS = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  mp4: "video/mp4",
  webm: "video/webm",
  mov: "video/quicktime",
  m4v: "video/x-m4v",
}

export async function GET(_request, { params }) {
  const { nama } = await params
  if (!nama || nama.includes("..") || nama.includes("/") || nama.includes("\\")) {
    return new Response("Tidak ditemukan", { status: 404 })
  }

  try {
    const data = await readFile(path.join(process.cwd(), "uploads", "galeri", nama))
    const ekstensi = nama.split(".").pop()?.toLowerCase() ?? ""
    const tipe = JENIS[ekstensi] || "application/octet-stream"
    return new Response(data, {
      headers: {
        "Content-Type": tipe,
        "Content-Disposition": `inline; filename="${nama}"`,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    })
  } catch {
    return new Response("Tidak ditemukan", { status: 404 })
  }
}
