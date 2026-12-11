import { AdminKosong } from "@/components/admin/admin-kosong"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Profil dinas — Admin Dinkes Boven Digoel",
}

export default async function AdminProfilDinasPage() {
  const item = await prisma.profilDinas.findUnique({ where: { id: "dinas" } })

  if (!item) {
    return (
      <AdminKosong
        judul="Profil belum ada"
        deskripsi="Jalankan seed basis data untuk mengisi profil awal."
      />
    )
  }

  return (
    <div className="max-w-3xl border border-border bg-background px-5 py-6">
      <p className="text-sm text-muted-foreground">
        Formulir sunting profil akan dilengkapi berikutnya. Pratinjau data saat
        ini:
      </p>
      <h2 className="mt-4 font-serif text-2xl text-foreground">{item.judul}</h2>
      <p className="mt-2 text-sm leading-relaxed text-foreground/90">{item.ringkasan}</p>
      <p className="mt-4 text-sm text-foreground/90">
        <span className="text-muted-foreground">Visi · </span>
        {item.visi}
      </p>
    </div>
  )
}
