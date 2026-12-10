import { DokumenRenstra } from "@/components/front/dokumen-renstra"
import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"

export const metadata = {
  title: "Dokumen RENSTRA — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Rencana Strategis (RENSTRA) Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default function DokumenRenstraPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <DokumenRenstra />
      </main>
      <Footer />
    </>
  )
}
