import { notFound } from "next/navigation"
import { UnduhanForm } from "@/app/admin/unduhan/form"
import { ubahUnduhan } from "@/app/admin/unduhan/actions"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Ubah unduhan — Admin Dinkes Boven Digoel",
}

export default async function AdminUnduhanUbahPage({ params }) {
  const { id } = await params
  const item = await prisma.unduhan.findUnique({ where: { id } })
  if (!item) notFound()

  return (
    <UnduhanForm
      action={ubahUnduhan.bind(null, item.id)}
      awal={item}
      labelKirim="Simpan perubahan"
    />
  )
}
