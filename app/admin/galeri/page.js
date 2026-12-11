import Link from "next/link"
import { Pencil, Play, Plus } from "lucide-react"
import { AdminKosong } from "@/components/admin/admin-kosong"
import { AdminPaginasi } from "@/components/admin/admin-paginasi"
import { AksiTooltip } from "@/components/admin/aksi-tooltip"
import { CariLangsung } from "@/components/admin/cari-langsung"
import { HapusTombol } from "@/components/admin/hapus-tombol"
import { aksiIkonKelas, formatTanggal, tombolUtamaKelas } from "@/lib/admin"
import { prisma } from "@/lib/prisma"
import { hapusGaleri } from "@/app/admin/galeri/actions"

export const dynamic = "force-dynamic"

const PER_HALAMAN = 8

export const metadata = {
  title: "Galeri — Admin Dinkes Boven Digoel",
}

export default async function AdminGaleriPage({ searchParams }) {
  const { q = "", halaman = "1" } = await searchParams
  const kata = String(q).trim()
  const halamanAngka = Math.max(1, Number(halaman) || 1)

  const where = kata ? { judul: { contains: kata } } : {}
  const total = await prisma.galeri.count({ where })
  const totalHalaman = Math.max(1, Math.ceil(total / PER_HALAMAN))
  const halamanAman = Math.min(halamanAngka, totalHalaman)
  const daftar = await prisma.galeri.findMany({
    where,
    orderBy: { tanggal: "desc" },
    skip: (halamanAman - 1) * PER_HALAMAN,
    take: PER_HALAMAN,
  })

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <CariLangsung
          hrefDasar="/admin/galeri"
          nilaiAwal={kata}
          placeholder="Cari judul galeri…"
        />
        <Link href="/admin/galeri/baru" className={`${tombolUtamaKelas} gap-1.5`}>
          <Plus className="h-4 w-4" />
          Tambah item
        </Link>
      </div>

      {kata && (
        <p className="mt-3 text-xs text-muted-foreground">
          {total} item cocok dengan “{kata}”
        </p>
      )}

      {daftar.length === 0 ? (
        <div className="mt-6">
          <AdminKosong
            judul={kata ? "Tidak ada item yang cocok" : "Galeri masih kosong"}
            deskripsi={
              kata
                ? "Coba kata kunci lain pada judul."
                : "Unggah foto atau video kegiatan dinas. Thumbnail dibuat otomatis."
            }
          />
        </div>
      ) : (
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {daftar.map((item) => (
            <li key={item.id} className="border border-border bg-background">
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={item.thumbnail || item.src}
                  alt=""
                  className="h-full w-full object-cover"
                />
                {item.jenis === "video" ? (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                    <span className="inline-flex size-9 items-center justify-center border border-white/80 bg-black/40 text-white">
                      <Play className="h-4 w-4 fill-current" />
                    </span>
                  </span>
                ) : null}
              </div>
              <div className="px-4 py-3">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                  {item.jenis === "video" ? "Video" : "Foto"}
                  <span className="mx-1.5">·</span>
                  {formatTanggal(item.tanggal)}
                </p>
                <p className="mt-1 font-serif text-base text-foreground">{item.judul}</p>
                <div className="mt-3 flex flex-wrap justify-end gap-2">
                  <AksiTooltip teks="Ubah">
                    <Link
                      href={`/admin/galeri/${item.id}`}
                      aria-label={`Ubah ${item.judul}`}
                      className={aksiIkonKelas}
                    >
                      <Pencil className="h-4 w-4" />
                    </Link>
                  </AksiTooltip>
                  <HapusTombol action={hapusGaleri} id={item.id} ikon />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {daftar.length > 0 && (
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Menampilkan {(halamanAman - 1) * PER_HALAMAN + 1}–
          {(halamanAman - 1) * PER_HALAMAN + daftar.length} dari {total} item
        </p>
      )}

      <AdminPaginasi
        halaman={halamanAman}
        totalHalaman={totalHalaman}
        hrefDasar="/admin/galeri"
        query={{ q: kata }}
      />
    </div>
  )
}
