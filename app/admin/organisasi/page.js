import { OrganisasiForm } from "@/app/admin/organisasi/form"
import { simpanOrganisasi } from "@/app/admin/organisasi/actions"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Organisasi — Admin Dinkes Boven Digoel",
}

export default async function AdminOrganisasiPage() {
  const item = await prisma.organisasi.findUnique({ where: { id: "organisasi" } })

  return (
    <div>
      <p className="mb-4 max-w-3xl text-sm text-muted-foreground">
        Unggah bagan struktur organisasi. Judul, keterangan, dan gambar ini
        tampil di halaman publik Organisasi.
      </p>
      <OrganisasiForm action={simpanOrganisasi} awal={item} />
    </div>
  )
}
