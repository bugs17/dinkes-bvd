import { notFound } from "next/navigation"
import { DokumenForm } from "@/app/admin/dokumen/form"
import { ubahDokumen } from "@/app/admin/dokumen/actions"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Ubah dokumen — Admin Dinkes Boven Digoel",
}

export default async function AdminDokumenUbahPage({ params }) {
  const { id } = await params
  const item = await prisma.dokumen.findUnique({ where: { id } })
  if (!item) notFound()

  return (
    <DokumenForm
      action={ubahDokumen.bind(null, item.id)}
      awal={item}
      labelKirim="Simpan perubahan"
    />
  )
}
