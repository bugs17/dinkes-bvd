import { AdminKosong } from "@/components/admin/admin-kosong"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "RSB — Admin Dinkes Boven Digoel",
}

export default async function AdminRsbPage() {
  const item = await prisma.rumahSakit.findUnique({ where: { slug: "rsb" } })

  if (!item) {
    return (
      <AdminKosong
        judul="Data RSB belum ada"
        deskripsi="Jalankan seed basis data untuk mengisi profil RSB."
      />
    )
  }

  return (
    <div className="max-w-3xl border border-border bg-background px-5 py-6">
      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
        {item.jenis}
      </p>
      <h2 className="mt-1 font-serif text-2xl text-foreground">{item.nama}</h2>
      <p className="mt-2 text-sm text-foreground/90">{item.alamat}</p>
      <p className="mt-1 text-sm text-muted-foreground">{item.jam}</p>
      <p className="mt-4 text-sm text-muted-foreground">
        Formulir sunting profil RSB menyusul.
      </p>
    </div>
  )
}
