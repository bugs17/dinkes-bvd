const PDF_CONTOH =
  "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf"

function daftarTahunan(jenis, nama, tahunAwal, tahunAkhir) {
  const daftar = []
  for (let tahun = tahunAkhir; tahun >= tahunAwal; tahun -= 1) {
    daftar.push({
      id: String(tahun),
      label: String(tahun),
      judul: `${nama} Tahun ${tahun}`,
      berkas:
        tahun === tahunAkhir
          ? PDF_CONTOH
          : `/api/dokumen/${jenis}/${tahun}`,
      urutan: tahun,
    })
  }
  return daftar
}

function daftarPeriode(jenis, nama, periode) {
  return periode.map(([mulai, selesai], index) => ({
    id: `${mulai}-${selesai}`,
    label: `${mulai}–${selesai}`,
    judul: `${nama} ${mulai}–${selesai}`,
    berkas: index === 0 ? PDF_CONTOH : `/api/dokumen/${jenis}/${mulai}-${selesai}`,
    urutan: mulai,
  }))
}

export const lakipList = daftarTahunan("lakip", "LAKIP", 2018, 2025)
export const renjaList = daftarTahunan("renja", "RENJA", 2018, 2025)
export const spmList = daftarTahunan("spm", "Laporan SPM", 2018, 2025)
export const renstraList = daftarPeriode("renstra", "RENSTRA", [
  [2026, 2030],
  [2021, 2025],
  [2016, 2020],
  [2011, 2015],
  [2006, 2010],
  [2001, 2005],
])

const katalog = {
  lakip: lakipList,
  renja: renjaList,
  renstra: renstraList,
  spm: spmList,
}

export function getDokumen(jenis, id) {
  return katalog[jenis]?.find((item) => item.id === id) ?? null
}

function pdfString(teks) {
  return teks.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)")
}

function isiHalaman(judul, nomor, total) {
  const baris = [
    "BT",
    "/F1 10 Tf",
    "50 800 Td",
    "(DINAS KESEHATAN KABUPATEN BOVEN DIGOEL) Tj",
    "0 -20 Td",
    "/F1 16 Tf",
    `(${pdfString(judul)}) Tj`,
    "0 -26 Td",
    "/F1 11 Tf",
    `(${pdfString(`Halaman ${nomor} dari ${total}`)}) Tj`,
    "0 -28 Td",
    "(Dokumen dummy. Berkas asli akan diunggah dari dasbor admin.) Tj",
    "0 -18 Td",
    "(Gulir di dalam panel untuk melihat halaman berikutnya.) Tj",
    "ET",
    "",
  ]
  return baris.join("\n")
}

export function buatPdfDummy(judul) {
  const jumlah = 8
  const fontId = 3
  const objek = {
    1: "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    3: `${fontId} 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n`,
  }

  const kids = []
  for (let i = 0; i < jumlah; i += 1) {
    const pageId = 4 + i * 2
    const contentId = 5 + i * 2
    kids.push(`${pageId} 0 R`)
    const stream = isiHalaman(judul, i + 1, jumlah)
    objek[pageId] =
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents ${contentId} 0 R /Resources << /Font << /F1 ${fontId} 0 R >> >> >>\nendobj\n`
    objek[contentId] =
      `${contentId} 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}endstream\nendobj\n`
  }

  objek[2] =
    `2 0 obj\n<< /Type /Pages /Kids [${kids.join(" ")}] /Count ${jumlah} >>\nendobj\n`

  const ids = Object.keys(objek)
    .map(Number)
    .sort((a, b) => a - b)

  let body = "%PDF-1.4\n"
  const offset = {}
  for (const id of ids) {
    offset[id] = body.length
    body += objek[id]
  }

  const startxref = body.length
  const size = ids[ids.length - 1] + 1
  let xref = `xref\n0 ${size}\n0000000000 65535 f \n`
  for (let i = 1; i < size; i += 1) {
    xref += `${String(offset[i]).padStart(10, "0")} 00000 n \n`
  }
  body += xref
  body += `trailer\n<< /Size ${size} /Root 1 0 R >>\nstartxref\n${startxref}\n%%EOF\n`
  return body
}
