import { mkdir, unlink, writeFile } from "node:fs/promises"
import path from "node:path"

const JENIS = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
}

const MAKS_BYTE = 5 * 1024 * 1024
const FOLDER = path.join(process.cwd(), "uploads", "puskesmas")
const PREFIX = "/api/unggahan/puskesmas/"

export async function simpanFotoPuskesmas(berkas) {
  const adaBerkas =
    berkas &&
    typeof berkas === "object" &&
    typeof berkas.arrayBuffer === "function" &&
    Number(berkas.size) > 0
  if (!adaBerkas) return null

  const ekstensi = JENIS[berkas.type]
  if (!ekstensi) {
    throw new Error("Foto harus JPEG, PNG, WEBP, atau GIF.")
  }
  if (berkas.size > MAKS_BYTE) {
    throw new Error("Ukuran foto maksimal 5 MB.")
  }

  await mkdir(FOLDER, { recursive: true })
  const nama = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ekstensi}`
  const buffer = Buffer.from(await berkas.arrayBuffer())
  await writeFile(path.join(FOLDER, nama), buffer)
  return `${PREFIX}${nama}`
}

export async function simpanBanyakFotoPuskesmas(daftar) {
  const hasil = []
  for (const berkas of daftar) {
    const url = await simpanFotoPuskesmas(berkas)
    if (url) hasil.push(url)
  }
  return hasil
}

export async function hapusFotoPuskesmas(url) {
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
