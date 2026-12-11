import Link from "next/link"
import { Eye, Pencil, Plus } from "lucide-react"
import { AdminKosong } from "@/components/admin/admin-kosong"
import { AdminPaginasi } from "@/components/admin/admin-paginasi"
import { AksiTooltip } from "@/components/admin/aksi-tooltip"
import { CariLangsung } from "@/components/admin/cari-langsung"
import { HapusTombol } from "@/components/admin/hapus-tombol"
import {
  aksiIkonKelas,
  formatTanggal,
  labelStatusBerita,
  STATUS_TERBIT,
  tombolUtamaKelas,
} from "@/lib/admin"
import {
  JENIS_GAMBAR,
  JENIS_TEKS,
  labelJenisPengumuman,
} from "@/lib/pengumuman"
import { prisma } from "@/lib/prisma"
import { hapusPengumuman } from "@/app/admin/pengumuman/actions"
import { cn } from "@/lib/utils"

export const dynamic = "force-dynamic"

const PER_HALAMAN = 6

export const metadata = {
  title: "Pengumuman — Admin Dinkes Boven Digoel",
}

export default async function AdminPengumumanPage({ searchParams }) {
  const { q = "", jenis = "", halaman = "1" } = await searchParams
  const kata = String(q).trim()
  const jenisFilter =
    jenis === JENIS_GAMBAR || jenis === JENIS_TEKS ? String(jenis) : ""
  const halamanAngka = Math.max(1, Number(halaman) || 1)

  const where = {
    ...(kata ? { judul: { contains: kata } } : {}),
    ...(jenisFilter ? { jenis: jenisFilter } : {}),
  }

  const total = await prisma.pengumuman.count({ where })
  const totalHalaman = Math.max(1, Math.ceil(total / PER_HALAMAN))
  const halamanAman = Math.min(halamanAngka, totalHalaman)
  const daftar = await prisma.pengumuman.findMany({
    where,
    orderBy: [{ urutan: "asc" }, { tanggal: "desc" }],
    skip: (halamanAman - 1) * PER_HALAMAN,
    take: PER_HALAMAN,
  })

  const filterHref = (nilai) => {
    const params = new URLSearchParams()
    if (kata) params.set("q", kata)
    if (nilai) params.set("jenis", nilai)
    const qs = params.toString()
    return qs ? `/admin/pengumuman?${qs}` : "/admin/pengumuman"
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <CariLangsung
          hrefDasar="/admin/pengumuman"
          nilaiAwal={kata}
          placeholder="Cari judul pengumuman…"
          query={{ jenis: jenisFilter }}
        />
        <Link href="/admin/pengumuman/baru" className={`${tombolUtamaKelas} gap-1.5`}>
          <Plus className="h-4 w-4" />
          Tambah pengumuman
        </Link>
      </div>

      <div
        role="group"
        aria-label="Filter jenis"
        className="mt-4 inline-flex border border-border"
      >
        {[
          { nilai: "", label: "Semua" },
          { nilai: JENIS_TEKS, label: "Teks" },
          { nilai: JENIS_GAMBAR, label: "Gambar" },
        ].map((item) => (
          <Link
            key={item.label}
            href={filterHref(item.nilai)}
            className={cn(
              "inline-flex h-8 items-center px-2.5 text-xs sm:text-sm",
              jenisFilter === item.nilai
                ? "bg-foreground text-background"
                : "bg-background text-foreground hover:bg-muted"
            )}
          >
            {item.label}
          </Link>
        ))}
      </div>

      {kata && (
        <p className="mt-3 text-xs text-muted-foreground">
          {total} pengumuman cocok dengan “{kata}”
        </p>
      )}

      {daftar.length === 0 ? (
        <div className="mt-6">
          <AdminKosong
            judul={kata ? "Tidak ada pengumuman yang cocok" : "Belum ada pengumuman"}
            deskripsi={
              kata
                ? "Coba kata kunci atau filter jenis lain."
                : "Tambah pengumuman teks untuk kolom beranda, atau gambar untuk poster Informasi."
            }
          />
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto border border-border bg-background">
          <table className="w-full min-w-[48rem] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-[11px] uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-2.5 font-medium">Judul</th>
                <th className="px-4 py-2.5 font-medium">Jenis</th>
                <th className="px-4 py-2.5 font-medium">Status</th>
                <th className="px-4 py-2.5 font-medium">Urutan</th>
                <th className="px-4 py-2.5 font-medium">Tanggal</th>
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
                      {item.isi ? (
                        <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                          {item.isi}
                        </p>
                      ) : null}
                    </td>
                    <td className="px-4 py-3 text-foreground/90">
                      {labelJenisPengumuman(item.jenis)}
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
                    <td className="px-4 py-3 text-foreground/90">{item.urutan}</td>
                    <td className="px-4 py-3 text-foreground/90">
                      {formatTanggal(item.tanggal)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap justify-end gap-2">
                        {item.jenis === JENIS_GAMBAR && item.gambar ? (
                          <AksiTooltip teks="Lihat gambar">
                            <a
                              href={item.gambar}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Lihat ${item.judul}`}
                              className={aksiIkonKelas}
                            >
                              <Eye className="h-4 w-4" />
                            </a>
                          </AksiTooltip>
                        ) : null}
                        <AksiTooltip teks="Ubah">
                          <Link
                            href={`/admin/pengumuman/${item.id}`}
                            aria-label={`Ubah ${item.judul}`}
                            className={aksiIkonKelas}
                          >
                            <Pencil className="h-4 w-4" />
                          </Link>
                        </AksiTooltip>
                        <HapusTombol action={hapusPengumuman} id={item.id} ikon />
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
          {(halamanAman - 1) * PER_HALAMAN + daftar.length} dari {total} pengumuman
        </p>
      )}

      <AdminPaginasi
        halaman={halamanAman}
        totalHalaman={totalHalaman}
        hrefDasar="/admin/pengumuman"
        query={{ q: kata, jenis: jenisFilter }}
      />
    </div>
  )
}
