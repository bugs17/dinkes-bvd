import { GaleriForm } from "@/app/admin/galeri/form"
import { buatGaleri } from "@/app/admin/galeri/actions"

export const metadata = {
  title: "Tambah galeri — Admin Dinkes Boven Digoel",
}

export default function AdminGaleriBaruPage() {
  return <GaleriForm action={buatGaleri} labelKirim="Simpan item" />
}
