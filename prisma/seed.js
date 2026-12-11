const { PrismaClient } = require("@prisma/client")

const prisma = new PrismaClient()

async function main() {
  await prisma.puskesmas.deleteMany()
  await prisma.distrik.deleteMany()
  await prisma.rumahSakit.deleteMany()
  await prisma.infografisPenyakit.deleteMany()
  await prisma.dokumen.deleteMany()
  await prisma.galeri.deleteMany()
  await prisma.unduhan.deleteMany()
  await prisma.pengumuman.deleteMany()
  await prisma.berita.deleteMany()
  await prisma.profilDinas.deleteMany()
  await prisma.organisasi.deleteMany()

  await prisma.berita.createMany({
    data: [
      {
        slug: "imunisasi-distrik-jair-mandobo",
        judul: "Pelaksanaan imunisasi di Distrik Jair dan Mandobo",
        ringkasan:
          "Tim puskesmas meninjau cakupan imunisasi dasar lengkap di kampung-kampung sepanjang jalur sungai.",
        gambar:
          "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
        isi: "<p>Tim puskesmas Distrik Jair dan Mandobo meninjau cakupan imunisasi dasar lengkap di kampung-kampung sepanjang jalur sungai.</p><p>Kader posyandu membantu mendata balita yang belum lengkap imunisasinya.</p>",
        tanggal: new Date("2026-12-05"),
        status: "terbit",
        kunjungan: 412,
      },
      {
        slug: "pembagian-kelambu-distrik-mindiptana",
        judul: "Pembagian kelambu di Distrik Mindiptana",
        ringkasan:
          "Upaya pencegahan malaria musim hujan. Pengambilan di puskesmas setempat.",
        gambar:
          "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80",
        isi: "<p>Dinas Kesehatan membagikan kelambu berinsektisida di Distrik Mindiptana.</p>",
        tanggal: new Date("2026-11-28"),
        status: "terbit",
        kunjungan: 288,
      },
      {
        slug: "jam-pelayanan-rsud-tanah-merah",
        judul: "Jam pelayanan RSUD Tanah Merah selama libur nasional",
        ringkasan: "IGD tetap 24 jam. Poliklinik rawat jalan tutup pada tanggal merah.",
        gambar:
          "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
        isi: "<p>RSUD Tanah Merah menyesuaikan jam pelayanan selama libur nasional.</p>",
        tanggal: new Date("2026-11-14"),
        status: "terbit",
        kunjungan: 640,
      },
    ],
  })

  await prisma.pengumuman.createMany({
    data: [
      {
        jenis: "teks",
        judul: "Posyandu Kampung Bande",
        isi: "Posyandu Kampung Bande Desember: setiap Rabu, pukul 08.00.",
        gambar: null,
        urutan: 1,
        status: "terbit",
        tanggal: new Date("2026-12-01"),
      },
      {
        jenis: "teks",
        judul: "Cuti bersama",
        isi: "Surat edaran cuti bersama: pelayanan administrasi tutup 25–26 Desember.",
        gambar: null,
        urutan: 2,
        status: "terbit",
        tanggal: new Date("2026-12-10"),
      },
      {
        jenis: "gambar",
        judul: "Imunisasi dasar lengkap",
        isi: "Jadwal posyandu Desember",
        gambar:
          "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80",
        urutan: 1,
        status: "terbit",
        tanggal: new Date("2026-12-01"),
      },
      {
        jenis: "gambar",
        judul: "Pakai kelambu setiap malam",
        isi: "Cegah malaria",
        gambar:
          "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80",
        urutan: 2,
        status: "terbit",
        tanggal: new Date("2026-11-20"),
      },
      {
        jenis: "gambar",
        judul: "Isi piringku untuk cegah stunting",
        isi: "Gizi ibu dan balita",
        gambar:
          "https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&w=900&q=80",
        urutan: 3,
        status: "terbit",
        tanggal: new Date("2026-11-15"),
      },
      {
        jenis: "gambar",
        judul: "Cuci tangan pakai sabun",
        isi: "Lima langkah, 20 detik",
        gambar:
          "https://images.unsplash.com/photo-1584744982493-9599d892c3c2?auto=format&fit=crop&w=900&q=80",
        urutan: 4,
        status: "terbit",
        tanggal: new Date("2026-11-10"),
      },
      {
        jenis: "gambar",
        judul: "Datang ke posyandu setiap bulan",
        isi: "Timbang, imunisasi, konseling",
        gambar:
          "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80",
        urutan: 5,
        status: "terbit",
        tanggal: new Date("2026-11-05"),
      },
      {
        jenis: "gambar",
        judul: "Gawat darurat 119",
        isi: "Ambulans 24 jam",
        gambar:
          "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=900&q=80",
        urutan: 6,
        status: "terbit",
        tanggal: new Date("2026-11-01"),
      },
    ],
  })

  await prisma.unduhan.createMany({
    data: [
      {
        judul: "Formulir Rujukan Pasien",
        ringkasan: "Form rujukan dari puskesmas ke RSUD atau fasilitas rujukan lain.",
        kategori: "Formulir",
        format: "PDF",
        ukuran: "186 KB",
        berkas:
          "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf",
        tanggal: new Date("2026-12-08"),
      },
      {
        judul: "Formulir Permintaan Vaksin",
        ringkasan: "Permintaan stok vaksin imunisasi rutin dari puskesmas ke dinas.",
        kategori: "Formulir",
        format: "PDF",
        ukuran: "142 KB",
        berkas: "/api/dokumen/unduhan/form-permintaan-vaksin",
        tanggal: new Date("2026-12-02"),
      },
      {
        judul: "Formulir Rekomendasi Izin Praktek Bidan",
        ringkasan:
          "Berkas permohonan rekomendasi operasional bidan praktek mandiri.",
        kategori: "Formulir",
        format: "PDF",
        ukuran: "210 KB",
        berkas: "/api/dokumen/unduhan/form-izin-praktek-bidan",
        tanggal: new Date("2026-11-20"),
      },
      {
        judul: "SOP Pelayanan Kesehatan Ibu dan Anak",
        ringkasan: "Standar prosedur pelayanan KIA di puskesmas dan jejaringnya.",
        kategori: "Pedoman",
        format: "PDF",
        ukuran: "1.2 MB",
        berkas: "/api/dokumen/unduhan/sop-pelayanan-kia",
        tanggal: new Date("2026-11-15"),
      },
      {
        judul: "Pedoman Penanganan Malaria",
        ringkasan:
          "Panduan tatalaksana malaria untuk tenaga kesehatan di Kabupaten Boven Digoel.",
        kategori: "Pedoman",
        format: "PDF",
        ukuran: "980 KB",
        berkas: "/api/dokumen/unduhan/pedoman-malaria",
        tanggal: new Date("2026-11-01"),
      },
      {
        judul: "Template Laporan Bulanan Puskesmas",
        ringkasan: "Lembar kerja rekapitulasi pelayanan bulanan UPT puskesmas.",
        kategori: "Laporan",
        format: "XLSX",
        ukuran: "84 KB",
        berkas: "/api/dokumen/unduhan/laporan-puskesmas-bulanan",
        tanggal: new Date("2026-10-28"),
      },
      {
        judul: "Template Laporan SPM",
        ringkasan: "Format isian Standar Pelayanan Minimal bidang kesehatan.",
        kategori: "Laporan",
        format: "DOCX",
        ukuran: "96 KB",
        berkas: "/api/dokumen/unduhan/template-spm",
        tanggal: new Date("2026-10-12"),
      },
      {
        judul: "Surat Edaran Penguatan Posyandu 2026",
        ringkasan:
          "Imbauan pelaksanaan posyandu dan pelaporan kader di seluruh distrik.",
        kategori: "Surat",
        format: "PDF",
        ukuran: "320 KB",
        berkas: "/api/dokumen/unduhan/surat-edaran-posyandu",
        tanggal: new Date("2026-10-05"),
      },
      {
        judul: "Kalender Imunisasi 2026",
        ringkasan: "Jadwal imunisasi rutin bayi, baduta, dan BIAS.",
        kategori: "Pedoman",
        format: "PDF",
        ukuran: "410 KB",
        berkas: "/api/dokumen/unduhan/kalender-imunisasi-2026",
        tanggal: new Date("2026-09-18"),
      },
      {
        judul: "Formulir Pengaduan Masyarakat",
        ringkasan:
          "Lembar pengaduan pelayanan kesehatan untuk ditindaklanjuti dinas.",
        kategori: "Formulir",
        format: "PDF",
        ukuran: "118 KB",
        berkas: "/api/dokumen/unduhan/form-keluhan-masyarakat",
        tanggal: new Date("2026-09-02"),
      },
    ],
  })

  await prisma.galeri.createMany({
    data: [
      {
        judul: "Imunisasi di Distrik Jair",
        jenis: "foto",
        src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80",
        tanggal: new Date("2026-12-05"),
      },
      {
        judul: "Penyuluhan pencegahan stunting",
        jenis: "video",
        src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        thumbnail:
          "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=80",
        tanggal: new Date("2026-11-28"),
      },
      {
        judul: "Posyandu Kampung Mandobo",
        jenis: "foto",
        src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1600&q=80",
        tanggal: new Date("2026-11-02"),
      },
    ],
  })

  await prisma.profilDinas.create({
    data: {
      id: "dinas",
      judul: "Profil Dinas",
      ringkasan:
        "Dinas Kesehatan Kabupaten Boven Digoel adalah perangkat daerah yang menyelenggarakan urusan pemerintahan di bidang kesehatan, dari pelayanan puskesmas hingga rujukan di Tanah Merah.",
      foto: JSON.stringify([
        "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1400&q=80",
      ]),
      fotoKeterangan: "Kantor Dinas Kesehatan Kabupaten Boven Digoel",
      tentang: [
        "Dinas Kesehatan Kabupaten Boven Digoel berkedudukan di Tanah Merah dan merupakan perangkat daerah yang menyelenggarakan urusan pemerintahan wajib di bidang kesehatan, sebagaimana diatur dalam Undang-Undang Nomor 23 Tahun 2014 tentang Pemerintahan Daerah. Dinas bertanggung jawab kepada Bupati melalui Sekretaris Daerah, dengan tugas merumuskan, melaksanakan, dan mengawasi kebijakan kesehatan di seluruh distrik.",
        "Dasar penyelenggaraan pelayanan merujuk pada Undang-Undang Nomor 17 Tahun 2023 tentang Kesehatan, yang menjamin hak setiap orang atas kesehatan dan mewajibkan pemerintah daerah menyediakan akses yang merata, termasuk ke kampung-kampung, wilayah sungai, dan perbatasan, dengan mengutamakan puskesmas, posyandu, dan rujukan ke RSUD. Pelaksanaan organisasi dan tata kerja dinas diatur lebih lanjut dalam Peraturan Daerah dan Peraturan Bupati Kabupaten Boven Digoel.",
      ],
      visi: "Masyarakat Boven Digoel yang sehat, mandiri, dan berkeadilan melalui pelayanan kesehatan yang merata dan bermutu.",
      misi: [
        "Meningkatkan akses dan mutu pelayanan kesehatan dasar di puskesmas dan jejaringnya.",
        "Memperkuat pencegahan dan pengendalian penyakit menular maupun tidak menular.",
        "Menurunkan angka stunting, kematian ibu, dan kematian bayi melalui gizi dan KIA.",
        "Menjamin ketersediaan sumber daya kesehatan, obat, dan alat kesehatan.",
        "Meningkatkan tata kelola, data, dan kemitraan lintas sektor.",
      ],
      tugas:
        "Melaksanakan urusan pemerintahan daerah di bidang kesehatan berdasarkan asas otonomi dan tugas pembantuan, sesuai Undang-Undang Nomor 23 Tahun 2014 tentang Pemerintahan Daerah dan Undang-Undang Nomor 17 Tahun 2023 tentang Kesehatan.",
      fungsi: [
        "Perumusan kebijakan teknis kesehatan.",
        "Pelaksanaan kebijakan kesehatan masyarakat, pencegahan penyakit, dan pelayanan kesehatan.",
        "Pembinaan dan pengawasan fasilitas kesehatan serta tenaga kesehatan.",
        "Pengelolaan sumber daya, data, dan informasi kesehatan.",
        "Pelaksanaan evaluasi dan pelaporan kinerja dinas.",
      ],
    },
  })

  await prisma.organisasi.create({
    data: {
      id: "organisasi",
      judul: "Struktur Organisasi",
      keterangan:
        "Bagan struktur organisasi Dinas Kesehatan Kabupaten Boven Digoel sesuai susunan kedinasan yang berlaku.",
      gambar: "/struktur-organisasi.svg?v=2",
      diunggah: "10 Desember 2026",
    },
  })

  await prisma.dokumen.createMany({
    data: [
      {
        jenis: "lakip",
        label: "2025",
        judul: "LAKIP Tahun 2025",
        berkas:
          "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf",
        urutan: 2025,
      },
      {
        jenis: "renja",
        label: "2025",
        judul: "RENJA Tahun 2025",
        berkas:
          "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf",
        urutan: 2025,
      },
      {
        jenis: "renstra",
        label: "2026–2030",
        judul: "RENSTRA 2026–2030",
        berkas:
          "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf",
        urutan: 2026,
      },
    ],
  })

  await prisma.infografisPenyakit.create({
    data: {
      tahun: 2025,
      judul: "10 Besar Penyakit Tahun 2025",
      gambar: "/penyakit/10-besar-2025.svg",
      sumber: "Rekapitulasi Puskesmas, RSUD, apotek, dan klinik",
    },
  })

  const mandobo = await prisma.distrik.create({
    data: { slug: "mandobo", nama: "Mandobo" },
  })
  await prisma.puskesmas.create({
    data: {
      slug: "tanah-merah",
      nama: "Puskesmas Tanah Merah",
      jenis: "Puskesmas rawat inap",
      alamat: "Jl. Trans Papua, Kel. Persatuan, Distrik Mandobo",
      telepon: "0821-4410-2201",
      jam: "Senin–Jumat 08.00–14.00 · IGD 24 jam",
      kepala: "dr. Maria Mahuze",
      foto: [
        "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1400&q=80",
      ],
      layanan: ["Pengobatan umum", "KIA dan KB", "Rawat inap"],
      tentang: ["Puskesmas Tanah Merah melayani ibu kota kabupaten."],
      distrikId: mandobo.id,
    },
  })

  await prisma.rumahSakit.createMany({
    data: [
      {
        slug: "rsud",
        nama: "RSUD Tanah Merah",
        singkatan: "RSUD",
        jenis: "Rumah Sakit Umum Daerah",
        alamat: "Jl. Trans Papua, Tanah Merah, Distrik Mandobo",
        telepon: "0971-211-445",
        jam: "IGD 24 jam · Poliklinik Senin–Jumat 08.00–14.00",
        kepala: "dr. Paulus Mahuze, Sp.PD",
        foto: [
          "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1400&q=80",
        ],
        layanan: ["IGD", "Rawat inap", "Rawat jalan"],
        tentang: ["RSUD Tanah Merah adalah rumah sakit rujukan kabupaten."],
        bed: {
          bedTersedia: 25,
          bedKapasitas: 86,
          kamarTersedia: 8,
          kamarKapasitas: 32,
        },
      },
      {
        slug: "rsb",
        nama: "RSB Tanah Merah",
        singkatan: "RSB",
        jenis: "Rumah Sakit Bersalin",
        alamat: "Kompleks kesehatan Tanah Merah, Distrik Mandobo",
        telepon: "0821-3300-7782",
        jam: "Persalinan 24 jam",
        kepala: "dr. Sofia Mahuze, Sp.OG",
        foto: [
          "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1400&q=80",
        ],
        layanan: ["Persalinan", "ANC dan PNC"],
        tentang: ["RSB Tanah Merah melayani persalinan dan kesehatan ibu-bayi."],
        bed: null,
      },
    ],
  })
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (error) => {
    console.error(error)
    await prisma.$disconnect()
    process.exit(1)
  })
