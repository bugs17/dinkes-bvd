import { notFound } from "next/navigation"
import { PengumumanForm } from "@/app/admin/pengumuman/form"
import { ubahPengumuman } from "@/app/admin/pengumuman/actions"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Ubah pengumuman — Admin Dinkes Boven Digoel",
}

export default async function AdminPengumumanUbahPage({ params }) {
  const { id } = await params
  const item = await prisma.pengumuman.findUnique({ where: { id } })
  if (!item) notFound()

  return (
    <PengumumanForm action={ubahPengumuman.bind(null, item.id)} awal={item} />
  )
}
