import { unstable_noStore as noStore } from "next/cache"
import { daftarFotoProfil } from "@/lib/admin"
import { prisma } from "@/lib/prisma"
import { daftarTeksJson } from "@/lib/puskesmas-meta"

export { daftarTeksJson, JENIS_PUSKESMAS } from "@/lib/puskesmas-meta"

export function bentukPuskesmasPublik(item) {
  if (!item) return null
  return {
    id: item.id,
    slug: item.slug,
    nama: item.nama,
    jenis: item.jenis,
    alamat: item.alamat,
    telepon: item.telepon,
    jam: item.jam,
    kepala: item.kepala,
    foto: daftarFotoProfil(item.foto),
    layanan: daftarTeksJson(item.layanan),
    tentang: daftarTeksJson(item.tentang),
    distrik: item.distrik
      ? { id: item.distrik.id, slug: item.distrik.slug, nama: item.distrik.nama }
      : null,
  }
}

export async function ambilPuskesmasBySlug(distrikSlug, slug) {
  noStore()
  const item = await prisma.puskesmas.findFirst({
    where: {
      slug,
      distrik: { slug: distrikSlug },
    },
    include: { distrik: true },
  })
  return bentukPuskesmasPublik(item)
}

export async function ambilPuskesmasTerkait(distrikSlug, slug) {
  noStore()
  const distrik = await prisma.distrik.findUnique({
    where: { slug: distrikSlug },
    include: { puskesmas: { orderBy: { nama: "asc" } } },
  })
  if (!distrik) return []
  return distrik.puskesmas
    .filter((item) => item.slug !== slug)
    .map((item) => ({
      nama: item.nama,
      href: `/upt-dinas/${distrik.slug}/${item.slug}`,
    }))
}

export async function ambilMenuUptDinas() {
  noStore()
  const distrik = await prisma.distrik.findMany({
    orderBy: { nama: "asc" },
    include: { puskesmas: { orderBy: { nama: "asc" } } },
  })
  return [
    ...distrik
      .filter((item) => item.puskesmas.length > 0)
      .map((item) => ({
        title: `Distrik ${item.nama}`,
        children: item.puskesmas.map((puskesmas) => ({
          title: puskesmas.nama,
          href: `/upt-dinas/${item.slug}/${puskesmas.slug}`,
        })),
      })),
    { title: "RSUD", href: "/upt-dinas/rsud" },
    { title: "RSB", href: "/upt-dinas/rsb" },
  ]
}
