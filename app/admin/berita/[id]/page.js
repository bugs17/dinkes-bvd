import { notFound } from "next/navigation"
import { BeritaForm } from "@/app/admin/berita/form"
import { ubahBerita } from "@/app/admin/berita/actions"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Ubah berita — Admin Dinkes Boven Digoel",
}

export default async function AdminBeritaUbahPage({ params }) {
  const { id } = await params
  const item = await prisma.berita.findUnique({ where: { id } })
  if (!item) notFound()

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <BeritaForm action={ubahBerita.bind(null, item.id)} awal={item} />
    </div>
  )
}
