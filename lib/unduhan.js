const PDF_CONTOH =
  "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf"

function berkas(id, contoh = false) {
  return contoh ? PDF_CONTOH : `/api/dokumen/unduhan/${id}`
}

export const unduhanList = [
  {
    id: "form-rujukan-pasien",
    judul: "Formulir Rujukan Pasien",
    ringkasan:
      "Form rujukan dari puskesmas ke RSUD atau fasilitas rujukan lain.",
    kategori: "Formulir",
    format: "PDF",
    ukuran: "186 KB",
    tanggal: "8 Desember 2026",
    tanggalIso: "2026-12-08",
    berkas: berkas("form-rujukan-pasien", true),
  },
  {
    id: "form-permintaan-vaksin",
    judul: "Formulir Permintaan Vaksin",
    ringkasan: "Permintaan stok vaksin imunisasi rutin dari puskesmas ke dinas.",
    kategori: "Formulir",
    format: "PDF",
    ukuran: "142 KB",
    tanggal: "2 Desember 2026",
    tanggalIso: "2026-12-02",
    berkas: berkas("form-permintaan-vaksin"),
  },
  {
    id: "form-izin-praktek-bidan",
    judul: "Formulir Rekomendasi Izin Praktek Bidan",
    ringkasan:
      "Berkas permohonan rekomendasi operasional bidan praktek mandiri.",
    kategori: "Formulir",
    format: "PDF",
    ukuran: "210 KB",
    tanggal: "20 November 2026",
    tanggalIso: "2026-11-20",
    berkas: berkas("form-izin-praktek-bidan"),
  },
  {
    id: "sop-pelayanan-kia",
    judul: "SOP Pelayanan Kesehatan Ibu dan Anak",
    ringkasan: "Standar prosedur pelayanan KIA di puskesmas dan jejaringnya.",
    kategori: "Pedoman",
    format: "PDF",
    ukuran: "1.2 MB",
    tanggal: "15 November 2026",
    tanggalIso: "2026-11-15",
    berkas: berkas("sop-pelayanan-kia", true),
  },
  {
    id: "pedoman-malaria",
    judul: "Pedoman Penanganan Malaria",
    ringkasan:
      "Panduan tatalaksana malaria untuk tenaga kesehatan di Kabupaten Boven Digoel.",
    kategori: "Pedoman",
    format: "PDF",
    ukuran: "980 KB",
    tanggal: "1 November 2026",
    tanggalIso: "2026-11-01",
    berkas: berkas("pedoman-malaria"),
  },
  {
    id: "laporan-puskesmas-bulanan",
    judul: "Template Laporan Bulanan Puskesmas",
    ringkasan: "Lembar kerja rekapitulasi pelayanan bulanan UPT puskesmas.",
    kategori: "Laporan",
    format: "XLSX",
    ukuran: "84 KB",
    tanggal: "28 Oktober 2026",
    tanggalIso: "2026-10-28",
    berkas: berkas("laporan-puskesmas-bulanan"),
  },
  {
    id: "template-spm",
    judul: "Template Laporan SPM",
    ringkasan: "Format isian Standar Pelayanan Minimal bidang kesehatan.",
    kategori: "Laporan",
    format: "DOCX",
    ukuran: "96 KB",
    tanggal: "12 Oktober 2026",
    tanggalIso: "2026-10-12",
    berkas: berkas("template-spm"),
  },
  {
    id: "surat-edaran-posyandu",
    judul: "Surat Edaran Penguatan Posyandu 2026",
    ringkasan: "Imbauan pelaksanaan posyandu dan pelaporan kader di seluruh distrik.",
    kategori: "Surat",
    format: "PDF",
    ukuran: "320 KB",
    tanggal: "5 Oktober 2026",
    tanggalIso: "2026-10-05",
    berkas: berkas("surat-edaran-posyandu"),
  },
  {
    id: "kalender-imunisasi-2026",
    judul: "Kalender Imunisasi 2026",
    ringkasan: "Jadwal imunisasi rutin bayi, baduta, dan BIAS.",
    kategori: "Pedoman",
    format: "PDF",
    ukuran: "410 KB",
    tanggal: "18 September 2026",
    tanggalIso: "2026-09-18",
    berkas: berkas("kalender-imunisasi-2026"),
  },
  {
    id: "form-keluhan-masyarakat",
    judul: "Formulir Pengaduan Masyarakat",
    ringkasan: "Lembar pengaduan pelayanan kesehatan untuk ditindaklanjuti dinas.",
    kategori: "Formulir",
    format: "PDF",
    ukuran: "118 KB",
    tanggal: "2 September 2026",
    tanggalIso: "2026-09-02",
    berkas: berkas("form-keluhan-masyarakat"),
  },
]

export const unduhanKategori = [
  "Semua",
  ...[...new Set(unduhanList.map((item) => item.kategori))],
]

export function getUnduhan(id) {
  return unduhanList.find((item) => item.id === id) ?? null
}
