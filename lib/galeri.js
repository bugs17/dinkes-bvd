import { unstable_noStore as noStore } from "next/cache"
import { formatTanggal } from "@/lib/admin"
import { prisma } from "@/lib/prisma"

export const GALERI_FOTO = "foto"
export const GALERI_VIDEO = "video"
export const galeriFilter = ["Semua", "Foto", "Video"]

export function bentukGaleriPublik(item) {
  if (!item) return null
  const tanggal = item.tanggal instanceof Date ? item.tanggal : new Date(item.tanggal)
  return {
    id: item.id,
    judul: item.judul,
    jenis: item.jenis === GALERI_VIDEO ? GALERI_VIDEO : GALERI_FOTO,
    src: item.src,
    thumbnail: item.thumbnail || item.src,
    tanggal: formatTanggal(tanggal),
    tanggalIso: tanggal.toISOString().slice(0, 10),
  }
}

export async function ambilGaleriPublik() {
  noStore()
  const daftar = await prisma.galeri.findMany({
    orderBy: { tanggal: "desc" },
  })
  return daftar.map(bentukGaleriPublik)
}
