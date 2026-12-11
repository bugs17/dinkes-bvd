import { unstable_noStore as noStore } from "next/cache"
import { STATUS_TERBIT } from "@/lib/admin"
import { prisma } from "@/lib/prisma"

export const JENIS_TEKS = "teks"
export const JENIS_GAMBAR = "gambar"

export function labelJenisPengumuman(jenis) {
  return jenis === JENIS_GAMBAR ? "Gambar" : "Teks"
}

const urutanPublik = [{ urutan: "asc" }, { tanggal: "desc" }]

export async function ambilPengumumanTeks() {
  noStore()
  return prisma.pengumuman.findMany({
    where: { jenis: JENIS_TEKS, status: STATUS_TERBIT },
    orderBy: urutanPublik,
  })
}

export async function ambilPengumumanGambar() {
  noStore()
  return prisma.pengumuman.findMany({
    where: { jenis: JENIS_GAMBAR, status: STATUS_TERBIT },
    orderBy: urutanPublik,
  })
}
