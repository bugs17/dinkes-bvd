import { AdminKosong } from "@/components/admin/admin-kosong"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "RSUD — Admin Dinkes Boven Digoel",
}

export default async function AdminRsudPage() {
  const item = await prisma.rumahSakit.findUnique({ where: { slug: "rsud" } })

  if (!item) {
    return (
      <AdminKosong
        judul="Data RSUD belum ada"
        deskripsi="Jalankan seed basis data untuk mengisi profil RSUD."
      />
    )
  }

  const bed = item.bed && typeof item.bed === "object" ? item.bed : null

  return (
    <div className="max-w-3xl border border-border bg-background px-5 py-6">
      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
        {item.jenis}
      </p>
      <h2 className="mt-1 font-serif text-2xl text-foreground">{item.nama}</h2>
      <p className="mt-2 text-sm text-foreground/90">{item.alamat}</p>
      <p className="mt-1 text-sm text-muted-foreground">{item.jam}</p>
      {bed && (
        <p className="mt-4 text-sm text-foreground">
          {bed.bedTersedia} bed tersedia dari {bed.bedKapasitas} kapasitas
          <span className="text-muted-foreground">
            {" "}
            · {bed.kamarTersedia} kamar tersedia
          </span>
        </p>
      )}
      <p className="mt-4 text-sm text-muted-foreground">
        Integrasi SIMRS dan formulir sunting menyusul.
      </p>
    </div>
  )
}
