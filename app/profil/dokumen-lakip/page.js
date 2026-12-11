import { DokumenLakip } from "@/components/front/dokumen-lakip"
import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"
import { ambilDokumenJenis } from "@/lib/dokumen"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Dokumen LAKIP — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Laporan Kinerja Instansi Pemerintah (LAKIP) Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default async function DokumenLakipPage() {
  const daftar = await ambilDokumenJenis("lakip")

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <DokumenLakip daftar={daftar} />
      </main>
      <Footer />
    </>
  )
}
