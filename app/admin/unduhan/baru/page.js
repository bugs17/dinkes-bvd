import { UnduhanForm } from "@/app/admin/unduhan/form"
import { buatUnduhan } from "@/app/admin/unduhan/actions"

export const metadata = {
  title: "Tambah unduhan — Admin Dinkes Boven Digoel",
}

export default function AdminUnduhanBaruPage() {
  return <UnduhanForm action={buatUnduhan} labelKirim="Simpan unduhan" />
}
