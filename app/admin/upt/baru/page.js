import { AdminKosong } from "@/components/admin/admin-kosong"
import { UptForm } from "@/app/admin/upt/form"
import { buatPuskesmas } from "@/app/admin/upt/actions"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Isi data puskesmas — Admin Dinkes Boven Digoel",
}

export default async function AdminUptBaruPage({ searchParams }) {
  const { distrik: distrikId = "" } = await searchParams
  const daftarDistrik = await prisma.distrik.findMany({
    orderBy: { nama: "asc" },
  })
  const distrik =
    daftarDistrik.find((item) => item.id === String(distrikId)) ?? null

  if (daftarDistrik.length === 0) {
    return (
      <AdminKosong
        judul="Belum ada distrik"
        deskripsi="Puskesmas hanya dapat diisi pada distrik yang sudah ada di basis data."
      />
    )
  }

  return (
    <div>
      <p className="mb-4 max-w-3xl text-sm text-muted-foreground">
        Isi foto dan profil puskesmas sesuai yang tampil di situs publik:
        nama, jenis, tentang, layanan, dan informasi kontak.
      </p>
      <UptForm
        action={buatPuskesmas}
        distrik={distrik}
        daftarDistrik={daftarDistrik}
      />
    </div>
  )
}
