import { PenyakitForm } from "@/app/admin/penyakit/form"
import { buatPenyakit } from "@/app/admin/penyakit/actions"

export const metadata = {
  title: "Tambah infografis penyakit — Admin Dinkes Boven Digoel",
}

export default function AdminPenyakitBaruPage() {
  return <PenyakitForm action={buatPenyakit} labelKirim="Simpan infografis" />
}
