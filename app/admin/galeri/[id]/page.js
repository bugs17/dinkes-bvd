import { notFound } from "next/navigation"
import { GaleriForm } from "@/app/admin/galeri/form"
import { ubahGaleri } from "@/app/admin/galeri/actions"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Ubah galeri — Admin Dinkes Boven Digoel",
}

export default async function AdminGaleriUbahPage({ params }) {
  const { id } = await params
  const item = await prisma.galeri.findUnique({ where: { id } })
  if (!item) notFound()

  return (
    <GaleriForm
      action={ubahGaleri.bind(null, item.id)}
      awal={item}
      labelKirim="Simpan perubahan"
    />
  )
}
