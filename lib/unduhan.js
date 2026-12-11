import { unstable_noStore as noStore } from "next/cache"
import { formatTanggal } from "@/lib/admin"
import { prisma } from "@/lib/prisma"

const PDF_CONTOH =
  "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf"

function berkasDummy(id, contoh = false) {
  return contoh ? PDF_CONTOH : `/api/dokumen/unduhan/${id}`
}

const unduhanContoh = [
  {
    id: "form-rujukan-pasien",
    judul: "Formulir Rujukan Pasien",
    berkas: berkasDummy("form-rujukan-pasien", true),
  },
  {
    id: "form-permintaan-vaksin",
    judul: "Formulir Permintaan Vaksin",
    berkas: berkasDummy("form-permintaan-vaksin"),
  },
  {
    id: "form-izin-praktek-bidan",
    judul: "Formulir Rekomendasi Izin Praktek Bidan",
    berkas: berkasDummy("form-izin-praktek-bidan"),
  },
  {
    id: "sop-pelayanan-kia",
    judul: "SOP Pelayanan Kesehatan Ibu dan Anak",
    berkas: berkasDummy("sop-pelayanan-kia", true),
  },
  {
    id: "pedoman-malaria",
    judul: "Pedoman Penanganan Malaria",
    berkas: berkasDummy("pedoman-malaria"),
  },
  {
    id: "laporan-puskesmas-bulanan",
    judul: "Template Laporan Bulanan Puskesmas",
    berkas: berkasDummy("laporan-puskesmas-bulanan"),
  },
  {
    id: "template-spm",
    judul: "Template Laporan SPM",
    berkas: berkasDummy("template-spm"),
  },
  {
    id: "surat-edaran-posyandu",
    judul: "Surat Edaran Penguatan Posyandu 2026",
    berkas: berkasDummy("surat-edaran-posyandu"),
  },
  {
    id: "kalender-imunisasi-2026",
    judul: "Kalender Imunisasi 2026",
    berkas: berkasDummy("kalender-imunisasi-2026"),
  },
  {
    id: "form-keluhan-masyarakat",
    judul: "Formulir Pengaduan Masyarakat",
    berkas: berkasDummy("form-keluhan-masyarakat"),
  },
]

export function getUnduhan(id) {
  return unduhanContoh.find((item) => item.id === id) ?? null
}

export function bentukUnduhanPublik(item) {
  if (!item) return null
  const tanggal = item.tanggal instanceof Date ? item.tanggal : new Date(item.tanggal)
  return {
    id: item.id,
    judul: item.judul,
    ringkasan: item.ringkasan,
    kategori: item.kategori,
    format: item.format,
    ukuran: item.ukuran,
    berkas: item.berkas,
    tanggal: formatTanggal(tanggal),
    tanggalIso: tanggal.toISOString().slice(0, 10),
  }
}

export async function ambilUnduhanPublik() {
  noStore()
  const daftar = await prisma.unduhan.findMany({
    orderBy: { tanggal: "desc" },
  })
  return daftar.map(bentukUnduhanPublik)
}
