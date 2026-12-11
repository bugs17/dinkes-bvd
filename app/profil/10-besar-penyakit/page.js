import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"
import { PenyakitArsip } from "@/components/front/penyakit-arsip"
import { ambilInfografisPenyakit } from "@/lib/penyakit"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "10 Besar Penyakit — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Infografis 10 besar penyakit Dinas Kesehatan Kabupaten Boven Digoel berdasarkan rekapitulasi fasilitas kesehatan.",
}

export default async function SepuluhBesarPenyakitPage() {
  const daftar = await ambilInfografisPenyakit()

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <PenyakitArsip daftar={daftar} />
      </main>
      <Footer />
    </>
  )
}
