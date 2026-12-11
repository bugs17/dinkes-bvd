import Link from "next/link"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Ringkasan — Admin Dinkes Boven Digoel",
}

export default async function AdminBerandaPage() {
  const [
    berita,
    pengumuman,
    unduhan,
    galeri,
    dokumen,
    penyakit,
    puskesmas,
    rumahSakit,
  ] = await Promise.all([
    prisma.berita.count(),
    prisma.pengumuman.count(),
    prisma.unduhan.count(),
    prisma.galeri.count(),
    prisma.dokumen.count(),
    prisma.infografisPenyakit.count(),
    prisma.puskesmas.count(),
    prisma.rumahSakit.count(),
  ])

  const kartu = [
    { title: "Berita", nilai: berita, href: "/admin/berita" },
    { title: "Pengumuman", nilai: pengumuman, href: "/admin/pengumuman" },
    { title: "Unduhan", nilai: unduhan, href: "/admin/unduhan" },
    { title: "Galeri", nilai: galeri, href: "/admin/galeri" },
    { title: "Dokumen", nilai: dokumen, href: "/admin/dokumen" },
    { title: "Infografis penyakit", nilai: penyakit, href: "/admin/penyakit" },
    { title: "Puskesmas", nilai: puskesmas, href: "/admin/upt" },
    { title: "Rumah sakit", nilai: rumahSakit, href: "/admin/rsud" },
  ]

  return (
    <div className="space-y-6">
      <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Kelola konten situs publik. Basis data pengembangan memakai SQLite
        melalui Prisma. Autentikasi Clerk akan ditambahkan kemudian.
      </p>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {kartu.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="block border border-border bg-background px-5 py-4 hover:bg-muted"
            >
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                {item.title}
              </p>
              <p className="mt-1 font-display text-3xl text-foreground">
                {item.nilai}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
