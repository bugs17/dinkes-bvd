import Link from "next/link"
import { Download, Eye, Pencil, Plus } from "lucide-react"
import { AdminKosong } from "@/components/admin/admin-kosong"
import { AdminPaginasi } from "@/components/admin/admin-paginasi"
import { AksiTooltip } from "@/components/admin/aksi-tooltip"
import { CariLangsung } from "@/components/admin/cari-langsung"
import { HapusTombol } from "@/components/admin/hapus-tombol"
import { aksiIkonKelas, tombolUtamaKelas } from "@/lib/admin"
import {
  hrefPublikDokumen,
  JENIS_DOKUMEN,
  jenisDokumen,
  labelJenisDokumen,
} from "@/lib/dokumen"
import { prisma } from "@/lib/prisma"
import { hapusDokumen } from "@/app/admin/dokumen/actions"
import { cn } from "@/lib/utils"

export const dynamic = "force-dynamic"

const PER_HALAMAN = 8

export const metadata = {
  title: "Dokumen — Admin Dinkes Boven Digoel",
}

export default async function AdminDokumenPage({ searchParams }) {
  const { q = "", jenis = "", halaman = "1" } = await searchParams
  const kata = String(q).trim()
  const jenisFilter = jenisDokumen(jenis)
  const halamanAngka = Math.max(1, Number(halaman) || 1)

  const where = {
    ...(kata
      ? {
          OR: [{ judul: { contains: kata } }, { label: { contains: kata } }],
        }
      : {}),
    ...(jenisFilter ? { jenis: jenisFilter } : {}),
  }

  const total = await prisma.dokumen.count({ where })
  const totalHalaman = Math.max(1, Math.ceil(total / PER_HALAMAN))
  const halamanAman = Math.min(halamanAngka, totalHalaman)
  const daftar = await prisma.dokumen.findMany({
    where,
    orderBy: [{ jenis: "asc" }, { urutan: "desc" }],
    skip: (halamanAman - 1) * PER_HALAMAN,
    take: PER_HALAMAN,
  })

  const filterHref = (nilai) => {
    const params = new URLSearchParams()
    if (kata) params.set("q", kata)
    if (nilai) params.set("jenis", nilai)
    const qs = params.toString()
    return qs ? `/admin/dokumen?${qs}` : "/admin/dokumen"
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <CariLangsung
          hrefDasar="/admin/dokumen"
          nilaiAwal={kata}
          placeholder="Cari judul atau tahun…"
          query={{ jenis: jenisFilter }}
        />
        <Link href="/admin/dokumen/baru" className={`${tombolUtamaKelas} gap-1.5`}>
          <Plus className="h-4 w-4" />
          Tambah dokumen
        </Link>
      </div>

      <div
        role="group"
        aria-label="Filter jenis"
        className="mt-4 inline-flex flex-wrap border border-border"
      >
        {[{ nilai: "", label: "Semua" }, ...JENIS_DOKUMEN].map((item) => (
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
          {total} dokumen cocok dengan “{kata}”
        </p>
      )}

      {daftar.length === 0 ? (
        <div className="mt-6">
          <AdminKosong
            judul={kata ? "Tidak ada dokumen yang cocok" : "Belum ada dokumen"}
            deskripsi={
              kata
                ? "Coba kata kunci atau filter jenis lain."
                : "Unggah LAKIP, RENJA, RENSTRA, atau laporan SPM untuk ditampilkan di profil."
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
                <th className="px-4 py-2.5 font-medium">Tahun / periode</th>
                <th className="px-4 py-2.5 text-right font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {daftar.map((item) => (
                <tr key={item.id} className="border-b border-border last:border-b-0">
                  <td className="px-4 py-3">
                    <p className="font-medium text-foreground">{item.judul}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Urutan {item.urutan}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-foreground/90">
                    {labelJenisDokumen(item.jenis)}
                  </td>
                  <td className="px-4 py-3 text-foreground/90">{item.label}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap justify-end gap-2">
                      <AksiTooltip teks="Lihat di situs">
                        <Link
                          href={hrefPublikDokumen(item.jenis)}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Lihat ${item.judul} di situs`}
                          className={aksiIkonKelas}
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                      </AksiTooltip>
                      {item.berkas ? (
                        <AksiTooltip teks="Unduh PDF">
                          <a
                            href={item.berkas}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Unduh ${item.judul}`}
                            className={aksiIkonKelas}
                          >
                            <Download className="h-4 w-4" />
                          </a>
                        </AksiTooltip>
                      ) : null}
                      <AksiTooltip teks="Ubah">
                        <Link
                          href={`/admin/dokumen/${item.id}`}
                          aria-label={`Ubah ${item.judul}`}
                          className={aksiIkonKelas}
                        >
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </AksiTooltip>
                      <HapusTombol action={hapusDokumen} id={item.id} ikon />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {daftar.length > 0 && (
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Menampilkan {(halamanAman - 1) * PER_HALAMAN + 1}–
          {(halamanAman - 1) * PER_HALAMAN + daftar.length} dari {total} dokumen
        </p>
      )}

      <AdminPaginasi
        halaman={halamanAman}
        totalHalaman={totalHalaman}
        hrefDasar="/admin/dokumen"
        query={{ q: kata, jenis: jenisFilter }}
      />
    </div>
  )
}
