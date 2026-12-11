import { AdminKosong } from "@/components/admin/admin-kosong"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Dokumen — Admin Dinkes Boven Digoel",
}

export default async function AdminDokumenPage() {
  const daftar = await prisma.dokumen.findMany({
    orderBy: [{ jenis: "asc" }, { urutan: "desc" }],
  })

  return (
    <div>
      <p className="mb-6 max-w-2xl text-sm text-muted-foreground">
        Arsip LAKIP, RENJA, RENSTRA, dan SPM. Formulir unggah berkas akan
        dilengkapi pada tahap berikutnya.
      </p>
      {daftar.length === 0 ? (
        <AdminKosong
          judul="Belum ada dokumen"
          deskripsi="Dokumen arsip akan tampil di sini setelah diunggah."
        />
      ) : (
        <div className="overflow-x-auto border border-border bg-background">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-[11px] uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-2.5 font-medium">Jenis</th>
                <th className="px-4 py-2.5 font-medium">Label</th>
                <th className="px-4 py-2.5 font-medium">Judul</th>
              </tr>
            </thead>
            <tbody>
              {daftar.map((item) => (
                <tr key={item.id} className="border-b border-border last:border-b-0">
                  <td className="px-4 py-3 uppercase text-foreground/90">{item.jenis}</td>
                  <td className="px-4 py-3 text-foreground/90">{item.label}</td>
                  <td className="px-4 py-3 text-foreground">{item.judul}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
