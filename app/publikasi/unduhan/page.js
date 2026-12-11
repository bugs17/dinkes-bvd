import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"
import { UnduhanDaftar } from "@/components/front/unduhan-daftar"
import { ambilUnduhanPublik } from "@/lib/unduhan"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Unduhan — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Formulir, pedoman, dan dokumen unduhan Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default async function UnduhanPage() {
  const daftar = await ambilUnduhanPublik()

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <UnduhanDaftar daftar={daftar} />
      </main>
      <Footer />
    </>
  )
}
