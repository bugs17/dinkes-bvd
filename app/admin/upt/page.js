import Link from "next/link"
import { Eye, Pencil, Plus } from "lucide-react"
import { AdminKosong } from "@/components/admin/admin-kosong"
import { AksiTooltip } from "@/components/admin/aksi-tooltip"
import { HapusTombol } from "@/components/admin/hapus-tombol"
import { aksiIkonKelas, daftarFotoProfil, tombolKelas } from "@/lib/admin"
import { prisma } from "@/lib/prisma"
import { hapusPuskesmas } from "@/app/admin/upt/actions"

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
      <p className="mb-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Distrik diambil dari basis data. Buka suntingan pada puskesmas untuk
        mengisi foto dan profil yang tampil di situs publik.
      </p>

      {daftar.length === 0 ? (
        <AdminKosong
          judul="Belum ada distrik"
          deskripsi="Data distrik akan tampil setelah diisi pada basis data."
        />
      ) : (
        <ul className="space-y-4">
          {daftar.map((distrik) => (
            <li key={distrik.id} className="border border-border bg-background">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3">
                <div>
                  <p className="font-serif text-lg text-foreground">
                    Distrik {distrik.nama}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {distrik.puskesmas.length} puskesmas
                  </p>
                </div>
                <Link
                  href={`/admin/upt/baru?distrik=${distrik.id}`}
                  className={`${tombolKelas} gap-1.5`}
                >
                  <Plus className="h-4 w-4" />
                  Isi data
                </Link>
              </div>

              {distrik.puskesmas.length === 0 ? (
                <p className="px-5 py-8 text-center text-sm text-muted-foreground">
                  Belum ada data puskesmas. Pilih isi data untuk menambahkan
                  foto dan profil.
                </p>
              ) : (
                <ul className="divide-y divide-border">
                  {distrik.puskesmas.map((item) => {
                    const foto = daftarFotoProfil(item.foto)[0]
                    return (
                      <li
                        key={item.id}
                        className="flex flex-col gap-3 px-5 py-3 sm:flex-row sm:items-center"
                      >
                        <div className="h-16 w-24 shrink-0 overflow-hidden border border-border bg-muted">
                          {foto ? (
                            <img
                              src={foto}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          ) : null}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-foreground">{item.nama}</p>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {item.jenis}
                            {item.kepala ? ` · ${item.kepala}` : ""}
                          </p>
                        </div>
                        <div className="flex shrink-0 flex-wrap gap-2 sm:justify-end">
                          <AksiTooltip teks="Lihat di situs">
                            <Link
                              href={`/upt-dinas/${distrik.slug}/${item.slug}`}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Lihat ${item.nama}`}
                              className={aksiIkonKelas}
                            >
                              <Eye className="h-4 w-4" />
                            </Link>
                          </AksiTooltip>
                          <AksiTooltip teks="Ubah">
                            <Link
                              href={`/admin/upt/${item.id}`}
                              aria-label={`Ubah ${item.nama}`}
                              className={aksiIkonKelas}
                            >
                              <Pencil className="h-4 w-4" />
                            </Link>
                          </AksiTooltip>
                          <HapusTombol action={hapusPuskesmas} id={item.id} ikon />
                        </div>
                      </li>
                    )
                  })}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
