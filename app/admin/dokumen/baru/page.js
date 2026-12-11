import { DokumenForm } from "@/app/admin/dokumen/form"
import { buatDokumen } from "@/app/admin/dokumen/actions"

export const metadata = {
  title: "Tambah dokumen — Admin Dinkes Boven Digoel",
}

export default function AdminDokumenBaruPage() {
  return <DokumenForm action={buatDokumen} labelKirim="Simpan dokumen" />
}
