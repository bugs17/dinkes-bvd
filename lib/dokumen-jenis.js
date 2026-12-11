export const JENIS_DOKUMEN = [
  {
    nilai: "lakip",
    label: "LAKIP",
    judulPublik: "Dokumen LAKIP",
    hrefPublik: "/profil/dokumen-lakip",
  },
  {
    nilai: "renja",
    label: "RENJA",
    judulPublik: "Dokumen RENJA",
    hrefPublik: "/profil/dokumen-renja",
  },
  {
    nilai: "renstra",
    label: "RENSTRA",
    judulPublik: "Dokumen RENSTRA",
    hrefPublik: "/profil/dokumen-renstra",
  },
  {
    nilai: "spm",
    label: "SPM",
    judulPublik: "Laporan SPM",
    hrefPublik: "/profil/laporan-spm",
  },
]

const JENIS_SET = new Set(JENIS_DOKUMEN.map((item) => item.nilai))

export function jenisDokumen(nilai) {
  return JENIS_SET.has(String(nilai || "")) ? String(nilai) : ""
}

export function labelJenisDokumen(jenis) {
  return JENIS_DOKUMEN.find((item) => item.nilai === jenis)?.label ?? jenis
}

export function hrefPublikDokumen(jenis) {
  return (
    JENIS_DOKUMEN.find((item) => item.nilai === jenis)?.hrefPublik ??
    "/profil/dokumen-lakip"
  )
}

export function urutanDariLabel(label) {
  const cocok = String(label || "").match(/(\d{4})/)
  return cocok ? Number(cocok[1]) : 0
}

export function judulDokumenOtomatis(jenis, tahun) {
  const nilai = jenisDokumen(jenis)
  if (!nilai || !tahun) return ""
  if (nilai === "renstra") return `RENSTRA ${tahun}`
  if (nilai === "spm") return `Laporan SPM Tahun ${tahun}`
  return `${nilai.toUpperCase()} Tahun ${tahun}`
}
