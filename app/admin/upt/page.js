import { AdminKosong } from "@/components/admin/admin-kosong"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "UPT puskesmas — Admin Dinkes Boven Digoel",
}

export default async function AdminUptPage() {
  const daftar = await prisma.distrik.findMany({
    orderBy: { nama: "asc" },
    include: { puskesmas: { orderBy: { nama: "asc" } } },
  })

  return (
    <div>
      <p className="mb-6 max-w-2xl text-sm text-muted-foreground">
        Distrik dan puskesmas dari basis data. Formulir tambah/ubah menyusul.
      </p>
      {daftar.length === 0 ? (
        <AdminKosong
          judul="Belum ada UPT"
          deskripsi="Data distrik dan puskesmas akan tampil setelah diisi."
        />
      ) : (
        <ul className="space-y-4">
          {daftar.map((distrik) => (
            <li key={distrik.id} className="border border-border bg-background px-5 py-4">
              <p className="font-serif text-lg text-foreground">
                Distrik {distrik.nama}
              </p>
              <ul className="mt-2 space-y-1 text-sm text-foreground/90">
                {distrik.puskesmas.map((item) => (
                  <li key={item.id}>
                    {item.nama}
                    <span className="text-muted-foreground"> · {item.jenis}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
