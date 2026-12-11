import Link from "next/link"
import { Eye, Pencil, Plus } from "lucide-react"
import { AdminKosong } from "@/components/admin/admin-kosong"
import { AdminPaginasi } from "@/components/admin/admin-paginasi"
import { CariLangsung } from "@/components/admin/cari-langsung"
import { AksiTooltip } from "@/components/admin/aksi-tooltip"
import { HapusTombol } from "@/components/admin/hapus-tombol"
import { StatusBeritaTombol } from "@/components/admin/status-berita-tombol"
import {
  aksiIkonKelas,
  formatTanggal,
  labelStatusBerita,
  STATUS_TERBIT,
  tombolUtamaKelas,
} from "@/lib/admin"
import { prisma } from "@/lib/prisma"
import { hapusBerita } from "@/app/admin/berita/actions"
import { cn } from "@/lib/utils"

export const dynamic = "force-dynamic"

const PER_HALAMAN = 8

export const metadata = {
  title: "Berita — Admin Dinkes Boven Digoel",
}

export default async function AdminBeritaPage({ searchParams }) {
  const { q = "", halaman = "1" } = await searchParams
  const kata = String(q).trim()
  const halamanAngka = Math.max(1, Number(halaman) || 1)

  const where = kata ? { judul: { contains: kata } } : {}

  const total = await prisma.berita.count({ where })
  const totalHalaman = Math.max(1, Math.ceil(total / PER_HALAMAN))
  const halamanAman = Math.min(halamanAngka, totalHalaman)
  const daftar = await prisma.berita.findMany({
    where,
    orderBy: { tanggal: "desc" },
    skip: (halamanAman - 1) * PER_HALAMAN,
    take: PER_HALAMAN,
  })

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <CariLangsung
          hrefDasar="/admin/berita"
          nilaiAwal={kata}
          placeholder="Cari judul berita…"
        />
        <Link href="/admin/berita/baru" className={`${tombolUtamaKelas} gap-1.5`}>
          <Plus className="h-4 w-4" />
          Tambah berita
        </Link>
      </div>

      {kata && (
        <p className="mt-3 text-xs text-muted-foreground">
          {total} berita cocok dengan “{kata}”
        </p>
      )}

      {daftar.length === 0 ? (
        <div className="mt-6">
          <AdminKosong
            judul={kata ? "Tidak ada berita yang cocok" : "Belum ada berita"}
            deskripsi={
              kata
                ? "Coba kata kunci lain pada judul."
                : "Tambah berita pertama untuk ditampilkan di situs publik."
            }
          />
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto border border-border bg-background">
          <table className="w-full min-w-[48rem] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-[11px] uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-2.5 font-medium">Judul</th>
                <th className="px-4 py-2.5 font-medium">Tanggal</th>
                <th className="px-4 py-2.5 font-medium">Status</th>
                <th className="px-4 py-2.5 text-right font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {daftar.map((item) => {
                const terbit = item.status === STATUS_TERBIT
                return (
                  <tr key={item.id} className="border-b border-border last:border-b-0">
                    <td className="px-4 py-3">
                      <p className="font-medium text-foreground">{item.judul}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{item.slug}</p>
                    </td>
                    <td className="px-4 py-3 text-foreground/90">
                      {formatTanggal(item.tanggal)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          "inline-flex h-6 items-center border px-2 text-[11px] uppercase tracking-wider",
                          terbit
                            ? "border-foreground bg-foreground text-background"
                            : "border-border bg-muted text-muted-foreground"
                        )}
                      >
                        {labelStatusBerita(item.status)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap justify-end gap-2">
                        <AksiTooltip teks="Lihat di situs">
                          <Link
                            href={`/berita/${item.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Lihat ${item.judul}`}
                            className={aksiIkonKelas}
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                        </AksiTooltip>
                        <StatusBeritaTombol
                          id={item.id}
                          status={item.status}
                          judul={item.judul}
                        />
                        <AksiTooltip teks="Ubah">
                          <Link
                            href={`/admin/berita/${item.id}`}
                            aria-label={`Ubah ${item.judul}`}
                            className={aksiIkonKelas}
                          >
                            <Pencil className="h-4 w-4" />
                          </Link>
                        </AksiTooltip>
                        <HapusTombol action={hapusBerita} id={item.id} ikon />
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {daftar.length > 0 && (
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Menampilkan {(halamanAman - 1) * PER_HALAMAN + 1}–
          {(halamanAman - 1) * PER_HALAMAN + daftar.length} dari {total} berita
        </p>
      )}

      <AdminPaginasi
        halaman={halamanAman}
        totalHalaman={totalHalaman}
        hrefDasar="/admin/berita"
        query={{ q: kata }}
      />
    </div>
  )
}
