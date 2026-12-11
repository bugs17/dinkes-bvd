const FOTO = {
  pkm1:
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1400&q=80",
  pkm2:
    "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1400&q=80",
  pkm3:
    "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1400&q=80",
  ruang:
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=80",
  gedung:
    "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1400&q=80",
  rsud:
    "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1400&q=80",
  rsb:
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1400&q=80",
}

const LAYANAN_DASAR = [
  "Pengobatan umum",
  "KIA dan KB",
  "Imunisasi",
  "Gizi",
  "Laboratorium sederhana",
  "Farmasi",
]

const LAYANAN_RAWAT_INAP = [...LAYANAN_DASAR, "Rawat inap", "IGD"]

export const uptDistrikList = [
  {
    slug: "mandobo",
    nama: "Mandobo",
    puskesmas: [
      {
        slug: "tanah-merah",
        nama: "Puskesmas Tanah Merah",
        jenis: "Puskesmas rawat inap",
        alamat: "Jl. Trans Papua, Kel. Persatuan, Distrik Mandobo",
        telepon: "0821-4410-2201",
        jam: "Senin–Jumat 08.00–14.00 · IGD 24 jam",
        kepala: "dr. Maria Mahuze",
        foto: [FOTO.pkm1, FOTO.ruang, FOTO.gedung],
        layanan: LAYANAN_RAWAT_INAP,
        tentang: [
          "Puskesmas Tanah Merah melayani ibu kota kabupaten dan kampung di sekitar Distrik Mandobo. Unit ini menjadi rujukan pertama sebelum pasien diteruskan ke RSUD.",
          "Pelayanan meliputi pengobatan umum, kesehatan ibu dan anak, imunisasi, gizi, serta rawat inap terbatas. Data dummy ini akan diganti dari basis data UPT.",
        ],
      },
      {
        slug: "mandobo",
        nama: "Puskesmas Mandobo",
        jenis: "Puskesmas non rawat inap",
        alamat: "Kampung Mandobo, Distrik Mandobo",
        telepon: "0822-3301-1188",
        jam: "Senin–Jumat 08.00–14.00",
        kepala: "dr. Yohanes Gebze",
        foto: [FOTO.pkm2],
        layanan: LAYANAN_DASAR,
        tentang: [
          "Puskesmas Mandobo menjangkau kampung di luar pusat Tanah Merah, termasuk jejaring pustu dan posyandu.",
          "Fokus pelayanan pada kesehatan dasar, imunisasi, dan rujukan ke Puskesmas Tanah Merah atau RSUD bila diperlukan.",
        ],
      },
    ],
  },
  {
    slug: "jair",
    nama: "Jair",
    puskesmas: [
      {
        slug: "jair",
        nama: "Puskesmas Jair",
        jenis: "Puskesmas rawat inap",
        alamat: "Kampung Jair, Distrik Jair",
        telepon: "0821-7788-0912",
        jam: "Senin–Jumat 08.00–14.00 · IGD 24 jam",
        kepala: "dr. Ester Kossay",
        foto: [FOTO.pkm3, FOTO.gedung],
        layanan: LAYANAN_RAWAT_INAP,
        tentang: [
          "Puskesmas Jair melayani wilayah sungai dan kampung di Distrik Jair. Akses pasien sering menggunakan jalur darat dan perairan.",
          "Unit rawat inap menampung kasus yang belum perlu dirujuk ke Tanah Merah. Jejaring pustu membantu imunisasi dan malaria.",
        ],
      },
      {
        slug: "getentiri",
        nama: "Puskesmas Getentiri",
        jenis: "Puskesmas non rawat inap",
        alamat: "Kampung Getentiri, Distrik Jair",
        telepon: "0813-2200-4471",
        jam: "Senin–Jumat 08.00–14.00",
        kepala: "dr. Hans Magai",
        foto: [FOTO.pkm2],
        layanan: LAYANAN_DASAR,
        tentang: [
          "Puskesmas Getentiri melayani kampung di bagian Distrik Jair yang lebih terpencil.",
          "Pelayanan harian berfokus pada pengobatan umum, KIA, dan rujukan ke Puskesmas Jair.",
        ],
      },
    ],
  },
  {
    slug: "mindiptana",
    nama: "Mindiptana",
    puskesmas: [
      {
        slug: "mindiptana",
        nama: "Puskesmas Mindiptana",
        jenis: "Puskesmas rawat inap",
        alamat: "Kampung Mindiptana, Distrik Mindiptana",
        telepon: "0822-1099-3340",
        jam: "Senin–Jumat 08.00–14.00 · IGD 24 jam",
        kepala: "dr. Leni Wamena",
        foto: [FOTO.pkm1, FOTO.ruang],
        layanan: LAYANAN_RAWAT_INAP,
        tentang: [
          "Puskesmas Mindiptana merupakan UPT di Distrik Mindiptana dengan layanan rawat inap dan pengendalian malaria.",
          "Kader posyandu dan pustu menjadi mitra untuk imunisasi serta pemantauan gizi balita.",
        ],
      },
    ],
  },
  {
    slug: "kouh",
    nama: "Kouh",
    puskesmas: [
      {
        slug: "kouh",
        nama: "Puskesmas Kouh",
        jenis: "Puskesmas non rawat inap",
        alamat: "Kampung Kouh, Distrik Kouh",
        telepon: "0812-5566-7781",
        jam: "Senin–Jumat 08.00–14.00",
        kepala: "dr. Petrus Mahuze",
        foto: [FOTO.pkm3],
        layanan: LAYANAN_DASAR,
        tentang: [
          "Puskesmas Kouh memberikan pelayanan kesehatan dasar bagi penduduk Distrik Kouh.",
          "Kasus yang membutuhkan rawat inap dirujuk ke puskesmas rawat inap terdekat atau RSUD Tanah Merah.",
        ],
      },
    ],
  },
  {
    slug: "waropko",
    nama: "Waropko",
    puskesmas: [
      {
        slug: "waropko",
        nama: "Puskesmas Waropko",
        jenis: "Puskesmas rawat inap",
        alamat: "Kampung Waropko, Distrik Waropko",
        telepon: "0821-9901-2256",
        jam: "Senin–Jumat 08.00–14.00 · IGD 24 jam",
        kepala: "dr. Sofia Gebze",
        foto: [FOTO.pkm2],
        layanan: LAYANAN_RAWAT_INAP,
        tentang: [
          "Puskesmas Waropko melayani Distrik Waropko dan kampung di sekitarnya, termasuk kasus rujukan dari pustu.",
          "Layanan unggulan mencakup KIA, imunisasi, dan penanganan malaria sebelum rujukan lanjut.",
        ],
      },
    ],
  },
  {
    slug: "bomakia",
    nama: "Bomakia",
    puskesmas: [
      {
        slug: "bomakia",
        nama: "Puskesmas Bomakia",
        jenis: "Puskesmas non rawat inap",
        alamat: "Kampung Bomakia, Distrik Bomakia",
        telepon: "0813-4412-0098",
        jam: "Senin–Jumat 08.00–14.00",
        kepala: "dr. Andreas Kossay",
        foto: [FOTO.pkm1],
        layanan: LAYANAN_DASAR,
        tentang: [
          "Puskesmas Bomakia menjangkau wilayah Distrik Bomakia dengan dukungan kunjungan ke kampung.",
          "Pelayanan menitikberatkan pada kesehatan ibu, imunisasi, dan rujukan tepat waktu.",
        ],
      },
    ],
  },
  {
    slug: "firiwage",
    nama: "Firiwage",
    puskesmas: [
      {
        slug: "firiwage",
        nama: "Puskesmas Firiwage",
        jenis: "Puskesmas non rawat inap",
        alamat: "Kampung Firiwage, Distrik Firiwage",
        telepon: "0822-6670-1145",
        jam: "Senin–Jumat 08.00–14.00",
        kepala: "dr. Yuliana Magai",
        foto: [FOTO.pkm3],
        layanan: LAYANAN_DASAR,
        tentang: [
          "Puskesmas Firiwage adalah UPT Dinas di Distrik Firiwage. Akses ke Tanah Merah menempuh perjalanan darat yang cukup jauh.",
          "Stok obat dan rujukan dikelola bersama dinas agar pelayanan dasar tetap berjalan.",
        ],
      },
    ],
  },
  {
    slug: "subur",
    nama: "Subur",
    puskesmas: [
      {
        slug: "subur",
        nama: "Puskesmas Subur",
        jenis: "Puskesmas non rawat inap",
        alamat: "Kampung Subur, Distrik Subur",
        telepon: "0812-8801-3344",
        jam: "Senin–Jumat 08.00–14.00",
        kepala: "dr. Leni Mote",
        foto: [FOTO.pkm2],
        layanan: LAYANAN_DASAR,
        tentang: [
          "Puskesmas Subur melayani penduduk Distrik Subur dengan jejaring posyandu di kampung.",
          "Data dummy ini mengikuti pola yang sama dengan UPT lain dan akan diisi dari basis data.",
        ],
      },
    ],
  },
]

export const uptRsud = {
  slug: "rsud",
  nama: "RSUD Tanah Merah",
  singkatan: "RSUD",
  jenis: "Rumah Sakit Umum Daerah",
  alamat: "Jl. Trans Papua, Tanah Merah, Distrik Mandobo",
  telepon: "0971-211-445",
  jam: "IGD 24 jam · Poliklinik Senin–Jumat 08.00–14.00",
  kepala: "dr. Paulus Mahuze, Sp.PD",
  foto: [FOTO.rsud, FOTO.gedung, FOTO.ruang, FOTO.pkm1],
  layanan: [
    "IGD",
    "Rawat inap",
    "Rawat jalan",
    "Kebidanan",
    "Bedah minor",
    "Laboratorium",
    "Radiologi",
    "Farmasi",
  ],
  tentang: [
    "RSUD Tanah Merah adalah rumah sakit rujukan Kabupaten Boven Digoel. Fasilitas ini menerima rujukan dari puskesmas di seluruh distrik.",
    "Instalasi Gawat Darurat buka 24 jam. Menu RSUD bersifat tetap dan tidak mengikuti data looping distrik.",
  ],
  bed: {
    sumber: "SIMRS RSUD Tanah Merah",
    diperbarui: "11 Desember 2026, 14.32 WIT",
    bedKapasitas: 86,
    bedTerisi: 61,
    bedTersedia: 25,
    kamarKapasitas: 32,
    kamarTerisi: 24,
    kamarTersedia: 8,
    kelas: [
      { nama: "VIP", kamar: 4, kapasitas: 4, terisi: 3, tersedia: 1 },
      { nama: "Kelas I", kamar: 6, kapasitas: 12, terisi: 9, tersedia: 3 },
      { nama: "Kelas II", kamar: 8, kapasitas: 24, terisi: 18, tersedia: 6 },
      { nama: "Kelas III", kamar: 10, kapasitas: 36, terisi: 26, tersedia: 10 },
      { nama: "ICU", kamar: 2, kapasitas: 4, terisi: 3, tersedia: 1 },
      { nama: "Isolasi", kamar: 2, kapasitas: 6, terisi: 2, tersedia: 4 },
    ],
  },
}

export const uptRsb = {
  slug: "rsb",
  nama: "RSB Tanah Merah",
  singkatan: "RSB",
  jenis: "Rumah Sakit Bersalin",
  alamat: "Kompleks kesehatan Tanah Merah, Distrik Mandobo",
  telepon: "0821-3300-7782",
  jam: "Persalinan 24 jam · Poliklinik Senin–Jumat 08.00–14.00",
  kepala: "dr. Sofia Mahuze, Sp.OG",
  foto: [FOTO.rsb, FOTO.ruang],
  layanan: [
    "Persalinan",
    "ANC dan PNC",
    "Kebidanan",
    "Kesehatan bayi",
    "KB",
    "Rawat inap ibu",
    "Farmasi",
  ],
  tentang: [
    "RSB Tanah Merah melayani persalinan dan kesehatan ibu–bayi sebagai rujukan dari puskesmas dan bidan di kabupaten.",
    "Menu RSB bersifat tetap. Data dummy ini akan dilengkapi profil dan foto resmi dari dasbor admin.",
  ],
}

export function getDistrik(slug) {
  return uptDistrikList.find((item) => item.slug === slug) ?? null
}

export function getPuskesmas(distrikSlug, slug) {
  const distrik = getDistrik(distrikSlug)
  if (!distrik) return null
  const puskesmas = distrik.puskesmas.find((item) => item.slug === slug)
  if (!puskesmas) return null
  return { ...puskesmas, distrik }
}

export function getPuskesmasTerkait(distrikSlug, slug) {
  const distrik = getDistrik(distrikSlug)
  if (!distrik) return []
  return distrik.puskesmas
    .filter((item) => item.slug !== slug)
    .map((item) => ({
      nama: item.nama,
      href: `/upt-dinas/${distrik.slug}/${item.slug}`,
    }))
}

export function paramsPuskesmas() {
  return uptDistrikList.flatMap((distrik) =>
    distrik.puskesmas.map((item) => ({
      distrik: distrik.slug,
      slug: item.slug,
    }))
  )
}

export const menuUptDinas = [
  ...uptDistrikList
    .filter((distrik) => distrik.puskesmas.length > 0)
    .map((distrik) => ({
      title: `Distrik ${distrik.nama}`,
      children: distrik.puskesmas.map((item) => ({
        title: item.nama,
        href: `/upt-dinas/${distrik.slug}/${item.slug}`,
      })),
    })),
  { title: "RSUD", href: "/upt-dinas/rsud" },
  { title: "RSB", href: "/upt-dinas/rsb" },
]
