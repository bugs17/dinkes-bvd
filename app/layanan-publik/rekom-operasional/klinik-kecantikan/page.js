import { KlinikKecantikanHalaman } from "@/components/front/klinik-kecantikan-halaman"
import { Footer } from "@/components/front/footer"

export const metadata = {
  title:
    "Klinik Kecantikan — Rekom Operasional — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Peta dan daftar klinik kecantikan yang terdaftar di Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default function KlinikKecantikanPage() {
  return (
    <>
      <KlinikKecantikanHalaman />
      <Footer />
    </>
  )
}
