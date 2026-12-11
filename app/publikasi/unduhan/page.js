import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"
import { UnduhanDaftar } from "@/components/front/unduhan-daftar"

export const metadata = {
  title: "Unduhan — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Formulir, pedoman, dan dokumen unduhan Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default function UnduhanPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <UnduhanDaftar />
      </main>
      <Footer />
    </>
  )
}
