import Link from "next/link"
import { Eye, Pencil, Plus } from "lucide-react"
import { AdminKosong } from "@/components/admin/admin-kosong"
import { AdminPaginasi } from "@/components/admin/admin-paginasi"
import { AksiTooltip } from "@/components/admin/aksi-tooltip"
import { CariLangsung } from "@/components/admin/cari-langsung"
import { HapusTombol } from "@/components/admin/hapus-tombol"
import { aksiIkonKelas, tombolUtamaKelas } from "@/lib/admin"
import { prisma } from "@/lib/prisma"
import { hapusPenyakit } from "@/app/admin/penyakit/actions"

export const dynamic = "force-dynamic"

const PER_HALAMAN = 8

export const metadata = {
  title: "10 Besar penyakit — Admin Dinkes Boven Digoel",
}

export default async function AdminPenyakitPage({ searchParams }) {
  const { q = "", halaman = "1" } = await searchParams
  const kata = String(q).trim()
  const halamanAngka = Math.max(1, Number(halaman) || 1)

  const where = kata
    ? {
        OR: [{ judul: { contains: kata } }, { sumber: { contains: kata } }],
      }
    : {}

  const total = await prisma.infografisPenyakit.count({ where })
  const totalHalaman = Math.max(1, Math.ceil(total / PER_HALAMAN))
  const halamanAman = Math.min(halamanAngka, totalHalaman)
  const daftar = await prisma.infografisPenyakit.findMany({
    where,
    orderBy: { tahun: "desc" },
    skip: (halamanAman - 1) * PER_HALAMAN,
    take: PER_HALAMAN,
  })

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <CariLangsung
          hrefDasar="/admin/penyakit"
          nilaiAwal={kata}
          placeholder="Cari judul atau sumber…"
        />
        <Link href="/admin/penyakit/baru" className={`${tombolUtamaKelas} gap-1.5`}>
          <Plus className="h-4 w-4" />
          Tambah infografis
        </Link>
      </div>

      {kata && (
        <p className="mt-3 text-xs text-muted-foreground">
          {total} infografis cocok dengan “{kata}”
        </p>
      )}

      {daftar.length === 0 ? (
        <div className="mt-6">
          <AdminKosong
            judul={kata ? "Tidak ada infografis yang cocok" : "Belum ada infografis"}
            deskripsi={
              kata
                ? "Coba kata kunci lain."
                : "Unggah gambar 10 besar penyakit untuk setiap tahun."
            }
          />
        </div>
      ) : (
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {daftar.map((item) => (
            <li key={item.id} className="border border-border bg-background">
              <div className="aspect-[16/9] overflow-hidden bg-muted">
                {item.gambar ? (
                  <img
                    src={item.gambar}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : null}
              </div>
              <div className="px-4 py-3">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                  {item.tahun}
                </p>
                <p className="mt-1 font-serif text-base text-foreground">{item.judul}</p>
                {item.sumber ? (
                  <p className="mt-1 text-xs text-muted-foreground">{item.sumber}</p>
                ) : null}
                <div className="mt-3 flex flex-wrap justify-end gap-2">
                  <AksiTooltip teks="Lihat di situs">
                    <Link
                      href="/profil/10-besar-penyakit"
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Lihat ${item.judul}`}
                      className={aksiIkonKelas}
                    >
                      <Eye className="h-4 w-4" />
                    </Link>
                  </AksiTooltip>
                  <AksiTooltip teks="Ubah">
                    <Link
                      href={`/admin/penyakit/${item.id}`}
                      aria-label={`Ubah ${item.judul}`}
                      className={aksiIkonKelas}
                    >
                      <Pencil className="h-4 w-4" />
                    </Link>
                  </AksiTooltip>
                  <HapusTombol action={hapusPenyakit} id={item.id} ikon />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {daftar.length > 0 && (
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Menampilkan {(halamanAman - 1) * PER_HALAMAN + 1}–
          {(halamanAman - 1) * PER_HALAMAN + daftar.length} dari {total} infografis
        </p>
      )}

      <AdminPaginasi
        halaman={halamanAman}
        totalHalaman={totalHalaman}
        hrefDasar="/admin/penyakit"
        query={{ q: kata }}
      />
    </div>
  )
}
