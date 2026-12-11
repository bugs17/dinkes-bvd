import { readFile } from "node:fs/promises"
import path from "node:path"

const JENIS = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  svg: "image/svg+xml",
}

export async function GET(_request, { params }) {
  const { nama } = await params
  if (!nama || nama.includes("..") || nama.includes("/") || nama.includes("\\")) {
    return new Response("Tidak ditemukan", { status: 404 })
  }

  try {
    const data = await readFile(
      path.join(process.cwd(), "uploads", "organisasi", nama)
    )
    const ekstensi = nama.split(".").pop()?.toLowerCase() ?? ""
    return new Response(data, {
      headers: {
        "Content-Type": JENIS[ekstensi] || "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    })
  } catch {
    return new Response("Tidak ditemukan", { status: 404 })
  }
}
