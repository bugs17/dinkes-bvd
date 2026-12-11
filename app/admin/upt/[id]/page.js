import { notFound } from "next/navigation"
import { UptForm } from "@/app/admin/upt/form"
import { ubahPuskesmas } from "@/app/admin/upt/actions"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Ubah puskesmas — Admin Dinkes Boven Digoel",
}

export default async function AdminUptUbahPage({ params }) {
  const { id } = await params
  const item = await prisma.puskesmas.findUnique({
    where: { id },
    include: { distrik: true },
  })
  if (!item) notFound()

  return (
    <div>
      <p className="mb-4 max-w-3xl text-sm text-muted-foreground">
        Data ini tampil di halaman publik {item.nama}: foto (slider jika lebih
        dari satu), tentang, layanan, alamat, telepon, jam, dan kepala.
      </p>
      <UptForm
        action={ubahPuskesmas.bind(null, item.id)}
        awal={item}
        distrik={item.distrik}
      />
    </div>
  )
}
