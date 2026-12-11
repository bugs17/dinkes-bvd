import { notFound } from "next/navigation"
import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"
import { UptProfil } from "@/components/front/upt-profil"
import {
  getPuskesmas,
  getPuskesmasTerkait,
  paramsPuskesmas,
} from "@/lib/upt-dinas"

export function generateStaticParams() {
  return paramsPuskesmas()
}

export async function generateMetadata({ params }) {
  const { distrik, slug } = await params
  const item = getPuskesmas(distrik, slug)
  if (!item) {
    return { title: "Puskesmas tidak ditemukan" }
  }
  return {
    title: `${item.nama} — Dinas Kesehatan Kabupaten Boven Digoel`,
    description: `${item.nama}, ${item.jenis} di Distrik ${item.distrik.nama}.`,
  }
}

export default async function PuskesmasPage({ params }) {
  const { distrik, slug } = await params
  const item = getPuskesmas(distrik, slug)

  if (!item) notFound()

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <UptProfil
          jejak={[
            { label: "Beranda", href: "/" },
            { label: "UPT Dinas" },
            { label: `Distrik ${item.distrik.nama}` },
            { label: item.nama },
          ]}
          nama={item.nama}
          jenis={`${item.jenis} · Distrik ${item.distrik.nama}`}
          foto={item.foto}
          alamat={item.alamat}
          telepon={item.telepon}
          jam={item.jam}
          kepala={item.kepala}
          layanan={item.layanan}
          tentang={item.tentang}
          terkait={getPuskesmasTerkait(distrik, slug)}
          terkaitJudul={`UPT lain di Distrik ${item.distrik.nama}`}
        />
      </main>
      <Footer />
    </>
  )
}
