import { AdminKosong } from "@/components/admin/admin-kosong"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "10 Besar penyakit — Admin Dinkes Boven Digoel",
}

export default async function AdminPenyakitPage() {
  const daftar = await prisma.infografisPenyakit.findMany({
    orderBy: { tahun: "desc" },
  })

  return (
    <div>
      <p className="mb-6 max-w-2xl text-sm text-muted-foreground">
        Infografis 10 besar penyakit per tahun. Unggah gambar akan ditambah
        kemudian.
      </p>
      {daftar.length === 0 ? (
        <AdminKosong
          judul="Belum ada infografis"
          deskripsi="Grafik tahunan akan tampil setelah diunggah."
        />
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {daftar.map((item) => (
            <li key={item.id} className="border border-border bg-background">
              {item.gambar && (
                <img
                  src={item.gambar}
                  alt=""
                  className="aspect-[16/9] w-full object-cover bg-muted"
                />
              )}
              <div className="px-4 py-3">
                <p className="font-serif text-base text-foreground">{item.judul}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.sumber}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
