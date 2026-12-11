import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"
import { Organisasi } from "@/components/front/organisasi"
import { ambilOrganisasi } from "@/lib/organisasi"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Struktur Organisasi — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Bagan struktur organisasi Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default async function OrganisasiPage() {
  const data = await ambilOrganisasi()

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <Organisasi data={data} />
      </main>
      <Footer />
    </>
  )
}
