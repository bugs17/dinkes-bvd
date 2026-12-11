import { mkdir, unlink, writeFile } from "node:fs/promises"
import path from "node:path"

const JENIS = {
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
    "docx",
  "application/vnd.ms-excel": "xls",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "xlsx",
  "application/vnd.ms-powerpoint": "ppt",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation":
    "pptx",
  "application/zip": "zip",
  "application/x-zip-compressed": "zip",
  "application/rtf": "rtf",
  "text/rtf": "rtf",
  "text/plain": "txt",
  "text/csv": "csv",
  "application/vnd.oasis.opendocument.text": "odt",
  "application/vnd.oasis.opendocument.spreadsheet": "ods",
}

const EKSTENSI = new Set(Object.values(JENIS))
const MAKS_BYTE = 8 * 1024 * 1024
const FOLDER = path.join(process.cwd(), "uploads", "unduhan")
const PREFIX = "/api/unggahan/unduhan/"

export function formatUkuranBerkas(byte) {
  const ukuran = Number(byte) || 0
  if (ukuran < 1024) return `${ukuran} B`
  const kb = ukuran / 1024
  if (kb < 1024) {
    const nilai = kb < 10 ? kb.toFixed(1) : String(Math.round(kb))
    return `${nilai.replace(/\.0$/, "")} KB`
  }
  const mb = kb / 1024
  const nilai = mb < 10 ? mb.toFixed(1) : String(Math.round(mb))
  return `${nilai.replace(/\.0$/, "")} MB`
}

function ekstensiDariBerkas(berkas) {
  const dariMime = JENIS[berkas.type]
  if (dariMime) return dariMime
  const nama = String(berkas.name || "")
  const ekstensi = nama.split(".").pop()?.toLowerCase() || ""
  if (EKSTENSI.has(ekstensi)) return ekstensi
  throw new Error(
    "Berkas harus PDF, Word, Excel, PowerPoint, ZIP, RTF, CSV, atau teks."
  )
}

export async function simpanBerkasUnduhan(berkas) {
  const adaBerkas =
    berkas &&
    typeof berkas === "object" &&
    typeof berkas.arrayBuffer === "function" &&
    Number(berkas.size) > 0
  if (!adaBerkas) return null

  const ekstensi = ekstensiDariBerkas(berkas)
  if (berkas.size > MAKS_BYTE) {
    throw new Error("Ukuran berkas maksimal 8 MB.")
  }

  await mkdir(FOLDER, { recursive: true })
  const nama = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ekstensi}`
  const buffer = Buffer.from(await berkas.arrayBuffer())
  await writeFile(path.join(FOLDER, nama), buffer)
  return {
    url: `${PREFIX}${nama}`,
    format: ekstensi.toUpperCase(),
    ukuran: formatUkuranBerkas(berkas.size),
  }
}

export async function hapusBerkasUnduhan(url) {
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
