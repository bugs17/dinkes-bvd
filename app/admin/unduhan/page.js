import Link from "next/link"
import { Download, Pencil, Plus } from "lucide-react"
import { AdminKosong } from "@/components/admin/admin-kosong"
import { AdminPaginasi } from "@/components/admin/admin-paginasi"
import { AksiTooltip } from "@/components/admin/aksi-tooltip"
import { CariLangsung } from "@/components/admin/cari-langsung"
import { HapusTombol } from "@/components/admin/hapus-tombol"
import { aksiIkonKelas, formatTanggal, tombolUtamaKelas } from "@/lib/admin"
import { prisma } from "@/lib/prisma"
import { hapusUnduhan } from "@/app/admin/unduhan/actions"

export const dynamic = "force-dynamic"

const PER_HALAMAN = 8

export const metadata = {
  title: "Unduhan — Admin Dinkes Boven Digoel",
}

export default async function AdminUnduhanPage({ searchParams }) {
  const { q = "", halaman = "1" } = await searchParams
  const kata = String(q).trim()
  const halamanAngka = Math.max(1, Number(halaman) || 1)

  const where = kata
    ? {
        OR: [
          { judul: { contains: kata } },
          { ringkasan: { contains: kata } },
          { kategori: { contains: kata } },
        ],
      }
    : {}

  const total = await prisma.unduhan.count({ where })
  const totalHalaman = Math.max(1, Math.ceil(total / PER_HALAMAN))
  const halamanAman = Math.min(halamanAngka, totalHalaman)
  const daftar = await prisma.unduhan.findMany({
    where,
    orderBy: { tanggal: "desc" },
    skip: (halamanAman - 1) * PER_HALAMAN,
    take: PER_HALAMAN,
  })

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <CariLangsung
          hrefDasar="/admin/unduhan"
          nilaiAwal={kata}
          placeholder="Cari judul atau kategori…"
        />
        <Link href="/admin/unduhan/baru" className={`${tombolUtamaKelas} gap-1.5`}>
          <Plus className="h-4 w-4" />
          Tambah unduhan
        </Link>
      </div>

      {kata && (
        <p className="mt-3 text-xs text-muted-foreground">
          {total} unduhan cocok dengan “{kata}”
        </p>
      )}

      {daftar.length === 0 ? (
        <div className="mt-6">
          <AdminKosong
            judul={kata ? "Tidak ada berkas yang cocok" : "Belum ada unduhan"}
            deskripsi={
              kata
                ? "Coba kata kunci lain pada judul, ringkasan, atau kategori."
                : "Unggah formulir atau dokumen dinas untuk ditampilkan di publikasi."
            }
          />
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto border border-border bg-background">
          <table className="w-full min-w-[48rem] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-[11px] uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-2.5 font-medium">Judul</th>
                <th className="px-4 py-2.5 font-medium">Kategori</th>
                <th className="px-4 py-2.5 font-medium">Tanggal</th>
                <th className="px-4 py-2.5 text-right font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {daftar.map((item) => (
                <tr key={item.id} className="border-b border-border last:border-b-0">
                  <td className="px-4 py-3">
                    <p className="font-medium text-foreground">{item.judul}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {item.format} · {item.ukuran}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-foreground/90">{item.kategori}</td>
                  <td className="px-4 py-3 text-foreground/90">
                    {formatTanggal(item.tanggal)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap justify-end gap-2">
                      <AksiTooltip teks="Unduh berkas">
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
                      <AksiTooltip teks="Ubah">
                        <Link
                          href={`/admin/unduhan/${item.id}`}
                          aria-label={`Ubah ${item.judul}`}
                          className={aksiIkonKelas}
                        >
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </AksiTooltip>
                      <HapusTombol action={hapusUnduhan} id={item.id} ikon />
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
          {(halamanAman - 1) * PER_HALAMAN + daftar.length} dari {total} unduhan
        </p>
      )}

      <AdminPaginasi
        halaman={halamanAman}
        totalHalaman={totalHalaman}
        hrefDasar="/admin/unduhan"
        query={{ q: kata }}
      />
    </div>
  )
}
