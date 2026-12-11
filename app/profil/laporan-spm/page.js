import { DokumenSpm } from "@/components/front/dokumen-spm"
import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"
import { ambilDokumenJenis } from "@/lib/dokumen"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Laporan SPM — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Laporan Standar Pelayanan Minimal bidang kesehatan Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default async function LaporanSpmPage() {
  const daftar = await ambilDokumenJenis("spm")

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <DokumenSpm daftar={daftar} />
      </main>
      <Footer />
    </>
  )
}
