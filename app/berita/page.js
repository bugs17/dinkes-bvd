import { BeritaDaftar } from "@/components/front/berita-daftar"
import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"
import { ambilBeritaTerbit } from "@/lib/berita"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Berita — Dinas Kesehatan Kabupaten Boven Digoel",
  description: "Berita dan kegiatan Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default async function BeritaPage({ searchParams }) {
  const { urut = "terbaru", halaman = "1" } = await searchParams
  const data = await ambilBeritaTerbit({
    urut: String(urut),
    halaman: Number(halaman) || 1,
  })

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <BeritaDaftar
          daftar={data.daftar}
          urut={data.urut}
          halaman={data.halaman}
          total={data.total}
          totalHalaman={data.totalHalaman}
        />
      </main>
      <Footer />
    </>
  )
}
