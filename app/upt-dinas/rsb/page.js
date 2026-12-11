import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"
import { UptProfil } from "@/components/front/upt-profil"
import { uptRsb } from "@/lib/upt-dinas"

export const metadata = {
  title: "RSB Tanah Merah — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Rumah Sakit Bersalin Tanah Merah, rujukan persalinan Kabupaten Boven Digoel.",
}

export default function RsbPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <UptProfil
          jejak={[
            { label: "Beranda", href: "/" },
            { label: "UPT Dinas" },
            { label: "RSB" },
          ]}
          nama={uptRsb.nama}
          jenis={uptRsb.jenis}
          foto={uptRsb.foto}
          alamat={uptRsb.alamat}
          telepon={uptRsb.telepon}
          jam={uptRsb.jam}
          kepala={uptRsb.kepala}
          layanan={uptRsb.layanan}
          tentang={uptRsb.tentang}
          terkait={[{ nama: "RSUD Tanah Merah", href: "/upt-dinas/rsud" }]}
          terkaitJudul="UPT rumah sakit"
        />
      </main>
      <Footer />
    </>
  )
}
