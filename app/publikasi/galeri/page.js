import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"
import { GaleriDaftar } from "@/components/front/galeri-daftar"
import { ambilGaleriPublik } from "@/lib/galeri"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Galeri — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Galeri foto dan video kegiatan Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default async function GaleriPage() {
  const daftar = await ambilGaleriPublik()

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <GaleriDaftar daftar={daftar} />
      </main>
      <Footer />
    </>
  )
}
