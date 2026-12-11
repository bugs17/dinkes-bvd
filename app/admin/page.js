import { AdminRingkasan } from "@/components/admin/admin-ringkasan"
import { daftarFotoProfil, STATUS_DRAF, STATUS_TERBIT } from "@/lib/admin"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Ringkasan — Admin Dinkes Boven Digoel",
}

export default async function AdminBerandaPage() {
  const [
    beritaTotal,
    beritaTerbit,
    beritaDraf,
    kunjungan,
    pengumumanTotal,
    pengumumanTerbit,
    unduhan,
    galeri,
    dokumen,
    penyakit,
    puskesmas,
    rumahSakit,
    beritaTerbaru,
    pengumumanTerbaru,
    profil,
    organisasi,
    penyakitTerbaru,
  ] = await Promise.all([
    prisma.berita.count(),
    prisma.berita.count({ where: { status: STATUS_TERBIT } }),
    prisma.berita.count({ where: { status: STATUS_DRAF } }),
    prisma.berita.aggregate({ _sum: { kunjungan: true } }),
    prisma.pengumuman.count(),
    prisma.pengumuman.count({ where: { status: STATUS_TERBIT } }),
    prisma.unduhan.count(),
    prisma.galeri.count(),
    prisma.dokumen.count(),
    prisma.infografisPenyakit.count(),
    prisma.puskesmas.count(),
    prisma.rumahSakit.count(),
    prisma.berita.findMany({
      orderBy: { updatedAt: "desc" },
      take: 6,
      select: {
        id: true,
        judul: true,
        status: true,
        updatedAt: true,
      },
    }),
    prisma.pengumuman.findMany({
      orderBy: { updatedAt: "desc" },
      take: 4,
      select: {
        id: true,
        judul: true,
        status: true,
        updatedAt: true,
      },
    }),
    prisma.profilDinas.findUnique({ where: { id: "dinas" } }),
    prisma.organisasi.findUnique({ where: { id: "organisasi" } }),
    prisma.infografisPenyakit.findFirst({ orderBy: { tahun: "desc" } }),
  ])

  const tahunIni = Number(
    new Intl.DateTimeFormat("en-GB", {
      year: "numeric",
      timeZone: "Asia/Jayapura",
    }).format(new Date())
  )
  const fotoProfil = daftarFotoProfil(profil?.foto)
  const profilSiap = Boolean(profil?.judul && profil?.visi && fotoProfil.length)
  const organisasiSiap = Boolean(organisasi?.gambar)
  const penyakitSiap = penyakitTerbaru?.tahun === tahunIni

  const aktivitas = [
    ...beritaTerbaru.map((item) => ({
      kunci: `berita-${item.id}`,
      jenis: "Berita",
      judul: item.judul,
      href: `/admin/berita/${item.id}`,
      status: item.status,
      waktu: item.updatedAt,
    })),
    ...pengumumanTerbaru.map((item) => ({
      kunci: `pengumuman-${item.id}`,
      jenis: "Pengumuman",
      judul: item.judul,
      href: `/admin/pengumuman/${item.id}`,
      status: item.status,
      waktu: item.updatedAt,
    })),
  ]
    .sort((a, b) => new Date(b.waktu) - new Date(a.waktu))
    .slice(0, 7)

  return (
    <AdminRingkasan
      data={{
        berita: { total: beritaTotal, terbit: beritaTerbit, draf: beritaDraf },
        pengumuman: { total: pengumumanTotal, terbit: pengumumanTerbit },
        unduhan,
        galeri,
        dokumen,
        penyakit,
        puskesmas,
        rumahSakit,
        kunjungan: kunjungan._sum.kunjungan || 0,
        aktivitas,
        kelengkapan: [
          {
            label: "Profil dinas",
            href: "/admin/profil-dinas",
            siap: profilSiap,
            ket: profilSiap
              ? `${fotoProfil.length} foto · visi terisi`
              : "Lengkapi foto dan visi misi",
          },
          {
            label: "Bagan organisasi",
            href: "/admin/organisasi",
            siap: organisasiSiap,
            ket: organisasiSiap ? "Gambar bagan terunggah" : "Unggah bagan organisasi",
          },
          {
            label: `Infografis ${tahunIni}`,
            href: "/admin/penyakit",
            siap: penyakitSiap,
            ket: penyakitSiap
              ? penyakitTerbaru.judul
              : "Belum ada data 10 besar tahun ini",
          },
          {
            label: "Berita terbit",
            href: "/admin/berita",
            siap: beritaTerbit > 0,
            ket:
              beritaDraf > 0
                ? `${beritaDraf} masih draf`
                : beritaTerbit > 0
                  ? `${beritaTerbit} tayang di situs`
                  : "Belum ada berita yang dipublikasikan",
          },
        ],
      }}
    />
  )
}
