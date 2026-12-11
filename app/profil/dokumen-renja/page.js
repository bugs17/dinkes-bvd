import { DokumenRenja } from "@/components/front/dokumen-renja"
import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"
import { ambilDokumenJenis } from "@/lib/dokumen"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Dokumen RENJA — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Rencana Kerja (RENJA) Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default async function DokumenRenjaPage() {
  const daftar = await ambilDokumenJenis("renja")

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <DokumenRenja daftar={daftar} />
      </main>
      <Footer />
    </>
  )
}
