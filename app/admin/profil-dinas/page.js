import { ProfilDinasForm } from "@/app/admin/profil-dinas/form"
import { simpanProfilDinas } from "@/app/admin/profil-dinas/actions"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Profil dinas — Admin Dinkes Boven Digoel",
}

export default async function AdminProfilDinasPage() {
  const item = await prisma.profilDinas.findUnique({ where: { id: "dinas" } })

  return (
    <div>
      <p className="mb-4 max-w-3xl text-sm text-muted-foreground">
        Data ini tampil di halaman publik Profil Dinas: judul, ringkasan, foto
        kantor (bisa lebih dari satu, tampil sebagai slider), tentang dinas,
        visi, misi, serta tugas pokok dan fungsi.
      </p>
      <ProfilDinasForm action={simpanProfilDinas} awal={item} />
    </div>
  )
}
