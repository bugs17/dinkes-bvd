import { readFile } from "node:fs/promises"
import path from "node:path"

export async function GET(_request, { params }) {
  const { nama } = await params
  if (!nama || nama.includes("..") || nama.includes("/") || nama.includes("\\")) {
    return new Response("Tidak ditemukan", { status: 404 })
  }

  try {
    const data = await readFile(path.join(process.cwd(), "uploads", "dokumen", nama))
    const ekstensi = nama.split(".").pop()?.toLowerCase() ?? ""
    if (ekstensi !== "pdf") {
      return new Response("Tidak ditemukan", { status: 404 })
    }
    return new Response(data, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${nama}"`,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    })
  } catch {
    return new Response("Tidak ditemukan", { status: 404 })
  }
}
