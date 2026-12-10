import { BeritaDaftar } from "@/components/front/berita-daftar"
import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"

export const metadata = {
  title: "Berita — Dinas Kesehatan Kabupaten Boven Digoel",
  description: "Berita dan kegiatan Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default function BeritaPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <BeritaDaftar />
      </main>
      <Footer />
    </>
  )
}
