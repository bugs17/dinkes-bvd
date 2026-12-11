import { PengumumanForm } from "@/app/admin/pengumuman/form"
import { buatPengumuman } from "@/app/admin/pengumuman/actions"

export const metadata = {
  title: "Tambah pengumuman — Admin Dinkes Boven Digoel",
}

export default function AdminPengumumanBaruPage() {
  return <PengumumanForm action={buatPengumuman} />
}
