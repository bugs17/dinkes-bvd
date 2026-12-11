import { AdminKosong } from "@/components/admin/admin-kosong"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Organisasi — Admin Dinkes Boven Digoel",
}

export default async function AdminOrganisasiPage() {
  const item = await prisma.organisasi.findUnique({ where: { id: "organisasi" } })

  if (!item) {
    return (
      <AdminKosong
        judul="Data organisasi belum ada"
        deskripsi="Jalankan seed basis data untuk mengisi bagan awal."
      />
    )
  }

  return (
    <div className="max-w-3xl border border-border bg-background">
      {item.gambar && (
        <img src={item.gambar} alt="" className="w-full bg-muted object-contain" />
      )}
      <div className="px-5 py-4">
        <h2 className="font-serif text-xl text-foreground">{item.judul}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{item.keterangan}</p>
      </div>
    </div>
  )
}
