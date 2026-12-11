import { DokumenRenstra } from "@/components/front/dokumen-renstra"
import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"
import { ambilDokumenJenis } from "@/lib/dokumen"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Dokumen RENSTRA — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Rencana Strategis (RENSTRA) Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default async function DokumenRenstraPage() {
  const daftar = await ambilDokumenJenis("renstra")

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <DokumenRenstra daftar={daftar} />
      </main>
      <Footer />
    </>
  )
}
