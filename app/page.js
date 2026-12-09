import { Berita } from "@/components/front/berita"
import { Footer } from "@/components/front/footer"
import { Hero } from "@/components/front/hero"
import { Informasi } from "@/components/front/informasi"
import { Navbar } from "@/components/front/navbar"
import { QuickLinks } from "@/components/front/quicklinks"
import { Tautan } from "@/components/front/tautan"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <QuickLinks />
        <Berita />
        <Informasi />
        <Tautan />
      </main>
      <Footer />
    </>
  )
}
