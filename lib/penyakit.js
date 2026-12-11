import { unstable_noStore as noStore } from "next/cache"
import { prisma } from "@/lib/prisma"

export function bentukPenyakitPublik(item) {
  if (!item) return null
  return {
    id: item.id,
    label: String(item.tahun),
    judul: item.judul,
    gambar: item.gambar || "",
    sumber: item.sumber || "",
    urutan: item.tahun,
  }
}

export async function ambilInfografisPenyakit() {
  noStore()
  const daftar = await prisma.infografisPenyakit.findMany({
    orderBy: { tahun: "desc" },
  })
  return daftar.map(bentukPenyakitPublik)
}
