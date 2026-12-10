import { DokumenSpm } from "@/components/front/dokumen-spm"
import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"

export const metadata = {
  title: "Laporan SPM — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Laporan Standar Pelayanan Minimal bidang kesehatan Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default function LaporanSpmPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <DokumenSpm />
      </main>
      <Footer />
    </>
  )
}
