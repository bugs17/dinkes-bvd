export function slugify(teks) {
  return String(teks)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

export function formatTanggal(nilai) {
  const tanggal = nilai instanceof Date ? nilai : new Date(nilai)
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(tanggal)
}

export function keInputTanggal(nilai) {
  const tanggal = nilai instanceof Date ? nilai : new Date(nilai)
  return tanggal.toISOString().slice(0, 10)
}

export function parseParagraf(teks) {
  return String(teks || "")
    .split(/\n\s*\n/)
    .map((baris) => baris.trim())
    .filter(Boolean)
}

export function gabungParagraf(daftar) {
  if (!Array.isArray(daftar)) return ""
  return daftar.join("\n\n")
}

export function parseBaris(teks) {
  return String(teks || "")
    .split(/\n/)
    .map((baris) => baris.trim())
    .filter(Boolean)
}

export function gabungBaris(daftar) {
  if (!Array.isArray(daftar)) return ""
  return daftar.join("\n")
}

export function daftarFotoProfil(nilai) {
  if (Array.isArray(nilai)) return nilai.map((item) => String(item).trim()).filter(Boolean)
  if (typeof nilai === "string") {
    const teks = nilai.trim()
    if (!teks) return []
    try {
      const parsed = JSON.parse(teks)
      if (Array.isArray(parsed)) return daftarFotoProfil(parsed)
    } catch {
      /* URL tunggal lama */
    }
    return [teks]
  }
  return []
}

function escapeHtml(teks) {
  return String(teks)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
}

export function isiKeHtml(isi) {
  if (!isi) return ""
  if (Array.isArray(isi)) {
    return isi.map((paragraf) => `<p>${escapeHtml(paragraf)}</p>`).join("")
  }
  if (typeof isi === "string") {
    const teks = isi.trim()
    if (teks.startsWith("[")) {
      try {
        const parsed = JSON.parse(teks)
        if (Array.isArray(parsed)) return isiKeHtml(parsed)
      } catch {
        /* HTML biasa */
      }
    }
    return isi
  }
  return ""
}

export function isiKosong(html) {
  return !String(html || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .trim()
}

export const inputKelas =
  "h-8 w-full border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"

export const areaKelas =
  "min-h-28 w-full border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"

export const labelKelas =
  "mb-1 block text-[11px] uppercase tracking-wider text-muted-foreground"

export const tombolUtamaKelas =
  "inline-flex h-8 items-center border border-foreground bg-foreground px-3 text-sm text-background hover:opacity-90"

export const tombolKelas =
  "inline-flex h-8 items-center border border-border bg-background px-3 text-sm text-foreground hover:bg-muted"

export const aksiIkonKelas =
  "inline-flex size-8 items-center justify-center border border-border bg-background text-foreground hover:bg-muted disabled:pointer-events-none disabled:opacity-50"

export const STATUS_DRAF = "draf"
export const STATUS_TERBIT = "terbit"

export function statusBerita(nilai) {
  return nilai === STATUS_TERBIT ? STATUS_TERBIT : STATUS_DRAF
}

export function labelStatusBerita(nilai) {
  return statusBerita(nilai) === STATUS_TERBIT ? "Terbit" : "Draf"
}
