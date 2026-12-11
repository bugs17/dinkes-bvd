import { notFound } from "next/navigation"
import { PenyakitForm } from "@/app/admin/penyakit/form"
import { ubahPenyakit } from "@/app/admin/penyakit/actions"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Ubah infografis penyakit — Admin Dinkes Boven Digoel",
}

export default async function AdminPenyakitUbahPage({ params }) {
  const { id } = await params
  const item = await prisma.infografisPenyakit.findUnique({ where: { id } })
  if (!item) notFound()

  return (
    <PenyakitForm
      action={ubahPenyakit.bind(null, item.id)}
      awal={item}
      labelKirim="Simpan perubahan"
    />
  )
}
