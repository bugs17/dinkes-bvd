import { unstable_noStore as noStore } from "next/cache"
import { prisma } from "@/lib/prisma"

export function bentukOrganisasi(item) {
  if (!item) return null
  return {
    judul: item.judul,
    keterangan: item.keterangan,
    gambar: item.gambar || "",
    diunggah: item.diunggah || "",
  }
}

export async function ambilOrganisasi() {
  noStore()
  const item = await prisma.organisasi.findUnique({ where: { id: "organisasi" } })
  return bentukOrganisasi(item)
}
