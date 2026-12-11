import { unstable_noStore as noStore } from "next/cache"
import { daftarFotoProfil } from "@/lib/admin"
import { prisma } from "@/lib/prisma"

function sebagaiDaftar(nilai) {
  if (Array.isArray(nilai)) return nilai.map((item) => String(item).trim()).filter(Boolean)
  if (typeof nilai === "string") {
    const teks = nilai.trim()
    if (!teks) return []
    try {
      const parsed = JSON.parse(teks)
      if (Array.isArray(parsed)) return sebagaiDaftar(parsed)
    } catch {
      /* teks biasa */
    }
    return [teks]
  }
  return []
}

export function bentukProfilDinas(item) {
  if (!item) return null
  return {
    id: item.id,
    judul: item.judul,
    ringkasan: item.ringkasan,
    foto: daftarFotoProfil(item.foto),
    fotoKeterangan: item.fotoKeterangan || "",
    tentang: sebagaiDaftar(item.tentang),
    visi: item.visi || "",
    misi: sebagaiDaftar(item.misi),
    tugas: item.tugas || "",
    fungsi: sebagaiDaftar(item.fungsi),
  }
}

export async function ambilProfilDinas() {
  noStore()
  const item = await prisma.profilDinas.findUnique({ where: { id: "dinas" } })
  return bentukProfilDinas(item)
}
