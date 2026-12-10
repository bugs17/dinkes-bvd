import { KlinikUtamaHalaman } from "@/components/front/klinik-utama-halaman"
import { Footer } from "@/components/front/footer"

export const metadata = {
  title:
    "Klinik Utama — Rekom Operasional — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Peta dan daftar klinik utama yang terdaftar di Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default function KlinikUtamaPage() {
  return (
    <>
      <KlinikUtamaHalaman />
      <Footer />
    </>
  )
}
