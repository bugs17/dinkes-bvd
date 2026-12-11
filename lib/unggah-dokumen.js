import { mkdir, unlink, writeFile } from "node:fs/promises"
import path from "node:path"

const MAKS_BYTE = 8 * 1024 * 1024
const FOLDER = path.join(process.cwd(), "uploads", "dokumen")
const PREFIX = "/api/unggahan/dokumen/"

function ekstensiPdf(berkas) {
  if (berkas.type === "application/pdf") return "pdf"
  const nama = String(berkas.name || "").split(".").pop()?.toLowerCase()
  if (nama === "pdf") return "pdf"
  throw new Error("Berkas harus PDF.")
}

export async function simpanBerkasDokumen(berkas) {
  const adaBerkas =
    berkas &&
    typeof berkas === "object" &&
    typeof berkas.arrayBuffer === "function" &&
    Number(berkas.size) > 0
  if (!adaBerkas) return null

  ekstensiPdf(berkas)
  if (berkas.size > MAKS_BYTE) {
    throw new Error("Ukuran berkas maksimal 8 MB.")
  }

  await mkdir(FOLDER, { recursive: true })
  const nama = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.pdf`
  const buffer = Buffer.from(await berkas.arrayBuffer())
  await writeFile(path.join(FOLDER, nama), buffer)
  return `${PREFIX}${nama}`
}

export async function hapusBerkasDokumen(url) {
  if (!url || !url.startsWith(PREFIX)) return
  const nama = url.slice(PREFIX.length)
  if (!nama || nama.includes("..") || nama.includes("/") || nama.includes("\\")) {
    return
  }
  try {
    await unlink(path.join(FOLDER, nama))
  } catch {
    /* file sudah tidak ada */
  }
}
