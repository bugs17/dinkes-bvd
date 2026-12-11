import { mkdir, unlink, writeFile } from "node:fs/promises"
import path from "node:path"

const JENIS = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/svg+xml": "svg",
}

const MAKS_BYTE = 5 * 1024 * 1024
const FOLDER = path.join(process.cwd(), "uploads", "organisasi")
const PREFIX = "/api/unggahan/organisasi/"

export async function simpanBaganOrganisasi(berkas) {
  const adaBerkas =
    berkas &&
    typeof berkas === "object" &&
    typeof berkas.arrayBuffer === "function" &&
    Number(berkas.size) > 0
  if (!adaBerkas) return null

  const dariMime = JENIS[berkas.type]
  const ekstensiNama = String(berkas.name || "").split(".").pop()?.toLowerCase()
  const dariNama =
    ekstensiNama === "jpeg"
      ? "jpg"
      : ["jpg", "png", "webp", "gif", "svg"].includes(ekstensiNama)
        ? ekstensiNama
        : null
  const ekstensi = dariMime || dariNama
  if (!ekstensi) {
    throw new Error("Bagan harus JPEG, PNG, WEBP, GIF, atau SVG.")
  }
  if (berkas.size > MAKS_BYTE) {
    throw new Error("Ukuran bagan maksimal 5 MB.")
  }

  await mkdir(FOLDER, { recursive: true })
  const nama = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ekstensi}`
  const buffer = Buffer.from(await berkas.arrayBuffer())
  await writeFile(path.join(FOLDER, nama), buffer)
  return `${PREFIX}${nama}`
}

export async function hapusBaganOrganisasi(url) {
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
