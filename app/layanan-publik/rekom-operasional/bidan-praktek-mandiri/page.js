import { BidanHalaman } from "@/components/front/bidan-halaman"
import { Footer } from "@/components/front/footer"

export const metadata = {
  title:
    "Bidan Praktek Mandiri — Rekom Operasional — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Peta dan daftar bidan praktek mandiri yang terdaftar di Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default function BidanPraktekMandiriPage() {
  return (
    <>
      <BidanHalaman />
      <Footer />
    </>
  )
}
