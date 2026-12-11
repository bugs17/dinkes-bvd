import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"
import { UptProfil } from "@/components/front/upt-profil"
import { uptRsud } from "@/lib/upt-dinas"

export const metadata = {
  title: "RSUD Tanah Merah — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Rumah Sakit Umum Daerah Tanah Merah, rujukan Kabupaten Boven Digoel.",
}

export default function RsudPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <UptProfil
          jejak={[
            { label: "Beranda", href: "/" },
            { label: "UPT Dinas" },
            { label: "RSUD" },
          ]}
          nama={uptRsud.nama}
          jenis={uptRsud.jenis}
          foto={uptRsud.foto}
          bed={uptRsud.bed}
          alamat={uptRsud.alamat}
          telepon={uptRsud.telepon}
          jam={uptRsud.jam}
          kepala={uptRsud.kepala}
          layanan={uptRsud.layanan}
          tentang={uptRsud.tentang}
          terkait={[{ nama: "RSB Tanah Merah", href: "/upt-dinas/rsb" }]}
          terkaitJudul="UPT rumah sakit"
        />
      </main>
      <Footer />
    </>
  )
}
