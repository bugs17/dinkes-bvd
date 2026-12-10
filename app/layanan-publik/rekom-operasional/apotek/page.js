import { ApotekHalaman } from "@/components/front/apotek-halaman"
import { Footer } from "@/components/front/footer"

export const metadata = {
  title: "Apotek — Rekom Operasional — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Peta dan daftar apotek yang terdaftar di Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default function ApotekPage() {
  return (
    <>
      <ApotekHalaman />
      <Footer />
    </>
  )
}
