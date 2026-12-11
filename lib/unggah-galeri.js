import { mkdir, unlink, writeFile } from "node:fs/promises"
import path from "node:path"

const GAMBAR = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
}

const VIDEO = {
  "video/mp4": "mp4",
  "video/webm": "webm",
  "video/quicktime": "mov",
  "video/x-m4v": "m4v",
}

const EKSTENSI_GAMBAR = new Set(Object.values(GAMBAR))
const EKSTENSI_VIDEO = new Set(Object.values(VIDEO))
const MAKS_GAMBAR = 5 * 1024 * 1024
const MAKS_VIDEO = 32 * 1024 * 1024
const MAKS_THUMB = 2 * 1024 * 1024
const FOLDER = path.join(process.cwd(), "uploads", "galeri")
const PREFIX = "/api/unggahan/galeri/"

function adaBerkas(berkas) {
  return (
    berkas &&
    typeof berkas === "object" &&
    typeof berkas.arrayBuffer === "function" &&
    Number(berkas.size) > 0
  )
}

function ekstensiDariNama(berkas) {
  return String(berkas.name || "").split(".").pop()?.toLowerCase() || ""
}

function ekstensiMedia(berkas, { thumbnail, jenis }) {
  if (thumbnail) {
    const dariMime = GAMBAR[berkas.type]
    if (dariMime) return dariMime
    const ekstensi = ekstensiDariNama(berkas)
    if (EKSTENSI_GAMBAR.has(ekstensi)) return ekstensi
    throw new Error("Thumbnail harus JPEG, PNG, WEBP, atau GIF.")
  }

  if (jenis === "video") {
    const dariMime = VIDEO[berkas.type]
    if (dariMime) return dariMime
    const ekstensi = ekstensiDariNama(berkas)
    if (EKSTENSI_VIDEO.has(ekstensi)) return ekstensi
    throw new Error("Video harus MP4, WEBM, atau MOV.")
  }

  const dariMime = GAMBAR[berkas.type]
  if (dariMime) return dariMime
  const ekstensi = ekstensiDariNama(berkas)
  if (EKSTENSI_GAMBAR.has(ekstensi)) return ekstensi
  throw new Error("Foto harus JPEG, PNG, WEBP, atau GIF.")
}

export async function simpanBerkasGaleri(
  berkas,
  { thumbnail = false, jenis = "foto" } = {}
) {
  if (!adaBerkas(berkas)) return null

  const ekstensi = ekstensiMedia(berkas, { thumbnail, jenis })
  const batas = thumbnail ? MAKS_THUMB : jenis === "video" ? MAKS_VIDEO : MAKS_GAMBAR
  if (berkas.size > batas) {
    throw new Error(
      thumbnail
        ? "Ukuran thumbnail maksimal 2 MB."
        : jenis === "video"
          ? "Ukuran video maksimal 32 MB."
          : "Ukuran foto maksimal 5 MB."
    )
  }

  await mkdir(FOLDER, { recursive: true })
  const nama = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ekstensi}`
  const buffer = Buffer.from(await berkas.arrayBuffer())
  await writeFile(path.join(FOLDER, nama), buffer)
  return `${PREFIX}${nama}`
}

export async function hapusBerkasGaleri(url) {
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

export async function hapusMediaGaleri(item) {
  if (!item) return
  await hapusBerkasGaleri(item.src)
  if (item.thumbnail && item.thumbnail !== item.src) {
    await hapusBerkasGaleri(item.thumbnail)
  }
}
