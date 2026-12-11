import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"
import { GaleriDaftar } from "@/components/front/galeri-daftar"

export const metadata = {
  title: "Galeri — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Galeri foto dan video kegiatan Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default function GaleriPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <GaleriDaftar />
      </main>
      <Footer />
    </>
  )
}
