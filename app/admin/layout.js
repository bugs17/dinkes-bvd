import { AdminShell } from "@/components/admin/admin-shell"

export const metadata = {
  title: "Admin — Dinas Kesehatan Kabupaten Boven Digoel",
  description: "Dasbor pengelolaan konten situs Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default function AdminLayout({ children }) {
  return <AdminShell>{children}</AdminShell>
}
