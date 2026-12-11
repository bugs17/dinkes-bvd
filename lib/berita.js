import { unstable_noStore as noStore } from "next/cache"
import { formatTanggal, STATUS_DRAF, STATUS_TERBIT } from "@/lib/admin"
import { prisma } from "@/lib/prisma"

export { STATUS_DRAF, STATUS_TERBIT }

export const PER_HALAMAN_PUBLIK = 6

export function bentukBeritaPublik(item) {
  if (!item) return null
  return {
    id: item.id,
    slug: item.slug,
    judul: item.judul,
    ringkasan: item.ringkasan,
    gambar: item.gambar,
    isi: item.isi,
    tanggal: formatTanggal(item.tanggal),
    status: item.status,
    kunjungan: item.kunjungan,
  }
}

export async function ambilBeritaTerbit({
  urut = "terbaru",
  halaman = 1,
  batas = PER_HALAMAN_PUBLIK,
} = {}) {
  noStore()
  const where = { status: STATUS_TERBIT }
  const total = await prisma.berita.count({ where })
  const totalHalaman = Math.max(1, Math.ceil(total / batas))
  const halamanAman = Math.min(Math.max(1, Number(halaman) || 1), totalHalaman)
  const daftar = await prisma.berita.findMany({
    where,
    orderBy: { tanggal: urut === "terlama" ? "asc" : "desc" },
    skip: (halamanAman - 1) * batas,
    take: batas,
  })

  return {
    daftar: daftar.map(bentukBeritaPublik),
    total,
    totalHalaman,
    halaman: halamanAman,
    urut: urut === "terlama" ? "terlama" : "terbaru",
  }
}

export async function ambilBeritaTerbaru(batas = 3) {
  noStore()
  const daftar = await prisma.berita.findMany({
    where: { status: STATUS_TERBIT },
    orderBy: { tanggal: "desc" },
    take: batas,
  })
  return daftar.map(bentukBeritaPublik)
}

export async function ambilBeritaBySlug(slug) {
  noStore()
  const item = await prisma.berita.findUnique({ where: { slug } })
  return bentukBeritaPublik(item)
}

export async function ambilBeritaRekomendasi(slug, batas = 4) {
  noStore()
  const daftar = await prisma.berita.findMany({
    where: { status: STATUS_TERBIT, slug: { not: slug } },
    orderBy: { tanggal: "desc" },
    take: batas,
  })
  return daftar.map(bentukBeritaPublik)
}
