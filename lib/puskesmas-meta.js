export const JENIS_PUSKESMAS = [
  "Puskesmas rawat inap",
  "Puskesmas non rawat inap",
]

export function daftarTeksJson(nilai) {
  if (Array.isArray(nilai)) {
    return nilai.map((item) => String(item).trim()).filter(Boolean)
  }
  if (typeof nilai === "string") {
    const teks = nilai.trim()
    if (!teks) return []
    try {
      const parsed = JSON.parse(teks)
      if (Array.isArray(parsed)) return daftarTeksJson(parsed)
    } catch {
      /* teks biasa */
    }
    return [teks]
  }
  return []
}
