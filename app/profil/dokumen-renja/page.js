import { DokumenRenja } from "@/components/front/dokumen-renja"
import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"

export const metadata = {
  title: "Dokumen RENJA — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Rencana Kerja (RENJA) Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default function DokumenRenjaPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <DokumenRenja />
      </main>
      <Footer />
    </>
  )
}
