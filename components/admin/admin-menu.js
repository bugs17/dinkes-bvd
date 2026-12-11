import {
  Activity,
  Baby,
  BedDouble,
  Building2,
  Download,
  FileText,
  Hospital,
  Images,
  LayoutDashboard,
  Megaphone,
  Network,
  Newspaper,
} from "lucide-react"

export const adminMenu = [
  { title: "Ringkasan", href: "/admin", ikon: LayoutDashboard },
  { title: "Berita", href: "/admin/berita", ikon: Newspaper },
  { title: "Pengumuman", href: "/admin/pengumuman", ikon: Megaphone },
  { title: "Unduhan", href: "/admin/unduhan", ikon: Download },
  { title: "Galeri", href: "/admin/galeri", ikon: Images },
  { title: "Profil dinas", href: "/admin/profil-dinas", ikon: Building2 },
  { title: "Organisasi", href: "/admin/organisasi", ikon: Network },
  { title: "Dokumen", href: "/admin/dokumen", ikon: FileText },
  { title: "10 Besar penyakit", href: "/admin/penyakit", ikon: Activity },
  { title: "UPT puskesmas", href: "/admin/upt", ikon: Hospital },
  { title: "RSUD", href: "/admin/rsud", ikon: BedDouble },
  { title: "RSB", href: "/admin/rsb", ikon: Baby },
]
