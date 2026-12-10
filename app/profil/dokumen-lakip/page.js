import { DokumenLakip } from "@/components/front/dokumen-lakip"
import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"

export const metadata = {
  title: "Dokumen LAKIP — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Laporan Kinerja Instansi Pemerintah (LAKIP) Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default function DokumenLakipPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <DokumenLakip />
      </main>
      <Footer />
    </>
  )
}
