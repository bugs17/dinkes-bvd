import { BeritaForm } from "@/app/admin/berita/form"
import { buatBerita } from "@/app/admin/berita/actions"

export const metadata = {
  title: "Tambah berita — Admin Dinkes Boven Digoel",
}

export default function AdminBeritaBaruPage() {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <BeritaForm action={buatBerita} />
    </div>
  )
}
