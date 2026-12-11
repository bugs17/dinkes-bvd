import { Berita } from "@/components/front/berita"
import { Footer } from "@/components/front/footer"
import { Hero } from "@/components/front/hero"
import { Informasi } from "@/components/front/informasi"
import { Navbar } from "@/components/front/navbar"
import { QuickLinks } from "@/components/front/quicklinks"
import { Tautan } from "@/components/front/tautan"
import { ambilPengumumanGambar } from "@/lib/pengumuman"

export const dynamic = "force-dynamic"

export default async function Home() {
  const poster = await ambilPengumumanGambar()

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <QuickLinks />
        <Berita />
        <Informasi daftar={poster} />
        <Tautan />
      </main>
      <Footer />
    </>
  )
}
