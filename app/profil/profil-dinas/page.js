import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"
import { ProfilDinas } from "@/components/front/profil-dinas"
import { ambilProfilDinas } from "@/lib/profil-dinas"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Profil Dinas — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Profil, visi, misi, serta tugas pokok dan fungsi Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default async function ProfilDinasPage() {
  const data = await ambilProfilDinas()

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <ProfilDinas data={data} />
      </main>
      <Footer />
    </>
  )
}
