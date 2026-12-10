import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"
import { Organisasi } from "@/components/front/organisasi"

export const metadata = {
  title: "Struktur Organisasi — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Bagan struktur organisasi Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default function OrganisasiPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <Organisasi />
      </main>
      <Footer />
    </>
  )
}
