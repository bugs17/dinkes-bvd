import Link from "next/link"
import {
  Activity,
  ArrowUpRight,
  BedDouble,
  Check,
  CircleAlert,
  Download,
  ExternalLink,
  FileText,
  Hospital,
  Images,
  Megaphone,
  Newspaper,
  Plus,
} from "lucide-react"
import { formatTanggal, labelStatusBerita, tombolKelas, tombolUtamaKelas } from "@/lib/admin"
import { cn } from "@/lib/utils"

function angka(nilai) {
  return new Intl.NumberFormat("id-ID").format(nilai || 0)
}

function formatRelatif(nilai) {
  const tanggal = nilai instanceof Date ? nilai : new Date(nilai)
  const selisih = Date.now() - tanggal.getTime()
  if (Number.isNaN(selisih) || selisih < 0) return formatTanggal(tanggal)
  const menit = Math.floor(selisih / 60000)
  if (menit < 1) return "Baru saja"
  if (menit < 60) return `${menit} menit lalu`
  const jam = Math.floor(menit / 60)
  if (jam < 24) return `${jam} jam lalu`
  const hari = Math.floor(jam / 24)
  if (hari < 7) return `${hari} hari lalu`
  return formatTanggal(tanggal)
}

function sapaanWit(tanggal) {
  const jam = Number(
    new Intl.DateTimeFormat("en-GB", {
      hour: "numeric",
      hour12: false,
      timeZone: "Asia/Jayapura",
    }).format(tanggal)
  )
  if (jam < 11) return "Selamat pagi"
  if (jam < 15) return "Selamat siang"
  if (jam < 18) return "Selamat sore"
  return "Selamat malam"
}

function tanggalWit(tanggal) {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jayapura",
  }).format(tanggal)
}

const PINTASAN = [
  {
    title: "Tulis berita",
    ket: "Kabar dinas untuk halaman utama",
    href: "/admin/berita/baru",
    ikon: Newspaper,
  },
  {
    title: "Pengumuman",
    ket: "Teks berjalan atau poster",
    href: "/admin/pengumuman/baru",
    ikon: Megaphone,
  },
  {
    title: "Unggah berkas",
    ket: "Unduhan untuk masyarakat",
    href: "/admin/unduhan/baru",
    ikon: Download,
  },
  {
    title: "Dokumen resmi",
    ket: "LAKIP, RENJA, RENSTRA, SPM",
    href: "/admin/dokumen/baru",
    ikon: FileText,
  },
]

export function AdminRingkasan({ data }) {
  const sekarang = new Date()
  const kartuUtama = [
    {
      title: "Berita",
      nilai: data.berita.total,
      href: "/admin/berita",
      ikon: Newspaper,
      ket:
        data.berita.draf > 0
          ? `${angka(data.berita.terbit)} terbit · ${angka(data.berita.draf)} draf`
          : `${angka(data.berita.terbit)} tayang di situs`,
    },
    {
      title: "Pengumuman",
      nilai: data.pengumuman.total,
      href: "/admin/pengumuman",
      ikon: Megaphone,
      ket: `${angka(data.pengumuman.terbit)} terbit`,
    },
    {
      title: "Unduhan",
      nilai: data.unduhan,
      href: "/admin/unduhan",
      ikon: Download,
      ket: "Berkas publik",
    },
    {
      title: "Galeri",
      nilai: data.galeri,
      href: "/admin/galeri",
      ikon: Images,
      ket: "Foto kegiatan",
    },
  ]

  const kartuLayanan = [
    {
      title: "Dokumen",
      nilai: data.dokumen,
      href: "/admin/dokumen",
      ikon: FileText,
    },
    {
      title: "Infografis",
      nilai: data.penyakit,
      href: "/admin/penyakit",
      ikon: Activity,
    },
    {
      title: "Puskesmas",
      nilai: data.puskesmas,
      href: "/admin/upt",
      ikon: Hospital,
    },
    {
      title: "Rumah sakit",
      nilai: data.rumahSakit,
      href: "/admin/rsud",
      ikon: BedDouble,
    },
  ]

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <section className="relative overflow-hidden border border-border bg-background">
        <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-primary/25 blur-3xl dark:bg-primary/20" />
        <div className="pointer-events-none absolute bottom-0 right-24 h-40 w-40 rounded-full bg-primary/10 blur-2xl" />
        <div className="absolute inset-y-0 left-0 w-1 bg-primary" />
        <div className="relative grid gap-8 px-6 py-7 md:grid-cols-[1fr_auto] md:items-end md:px-8 md:py-8">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {tanggalWit(sekarang)}
            </p>
            <h2 className="mt-2 font-display text-3xl tracking-tight text-foreground md:text-4xl">
              {sapaanWit(sekarang)}.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-[15px]">
              Dasbor Dinas Kesehatan Kabupaten Boven Digoel. Kelola konten
              yang tampil di situs publik — dari berita hingga profil layanan.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href="/admin/berita/baru" className={`${tombolUtamaKelas} gap-1.5`}>
                <Plus className="h-4 w-4" />
                Tambah berita
              </Link>
              <Link href="/" className={`${tombolKelas} gap-1.5`}>
                <ExternalLink className="h-3.5 w-3.5" />
                Lihat situs
              </Link>
            </div>
          </div>
          <dl className="grid grid-cols-3 gap-px border border-border bg-border md:min-w-[20rem]">
            <div className="bg-background px-4 py-3">
              <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">
                Tayang
              </dt>
              <dd className="mt-1 font-display text-2xl text-foreground">
                {angka(data.berita.terbit + data.pengumuman.terbit)}
              </dd>
            </div>
            <div className="bg-background px-4 py-3">
              <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">
                Kunjungan
              </dt>
              <dd className="mt-1 font-display text-2xl text-foreground">
                {angka(data.kunjungan)}
              </dd>
            </div>
            <div className="bg-background px-4 py-3">
              <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">
                Faskes
              </dt>
              <dd className="mt-1 font-display text-2xl text-foreground">
                {angka(data.puskesmas + data.rumahSakit)}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-end justify-between gap-3">
          <h3 className="font-serif text-lg text-foreground">Isi situs</h3>
          <p className="text-xs text-muted-foreground">Ringkasan konten yang dikelola</p>
        </div>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {kartuUtama.map((item) => {
            const Ikon = item.ikon
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col border border-border bg-background p-4 transition-colors hover:border-primary/50 hover:bg-primary/5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex size-9 items-center justify-center border border-border bg-muted text-foreground group-hover:border-primary/40 group-hover:bg-primary/15">
                      <Ikon className="h-4 w-4" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                  <p className="mt-4 text-[11px] uppercase tracking-wider text-muted-foreground">
                    {item.title}
                  </p>
                  <p className="mt-0.5 font-display text-3xl tabular-nums text-foreground">
                    {angka(item.nilai)}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.ket}</p>
                </Link>
              </li>
            )
          })}
        </ul>
        <ul className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {kartuLayanan.map((item) => {
            const Ikon = item.ikon
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3 border border-border bg-background px-4 py-3 transition-colors hover:bg-muted"
                >
                  <Ikon className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <span className="min-w-0 flex-1 truncate text-sm text-foreground">
                    {item.title}
                  </span>
                  <span className="font-display text-lg tabular-nums text-foreground">
                    {angka(item.nilai)}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.9fr)]">
        <section className="border border-border bg-background">
          <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
            <h3 className="font-serif text-lg text-foreground">Aktivitas terbaru</h3>
            <Link
              href="/admin/berita"
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              Semua berita
            </Link>
          </div>
          {data.aktivitas.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-muted-foreground">
              Belum ada suntingan. Mulai dengan menulis berita atau pengumuman.
            </p>
          ) : (
            <ul>
              {data.aktivitas.map((item) => (
                <li key={item.kunci} className="border-b border-border last:border-b-0">
                  <Link
                    href={item.href}
                    className="flex items-start gap-3 px-5 py-3.5 hover:bg-muted"
                  >
                    <span className="mt-0.5 inline-flex h-6 shrink-0 items-center border border-border px-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">
                      {item.jenis}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-foreground">
                        {item.judul}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {formatRelatif(item.waktu)}
                        {item.status ? ` · ${labelStatusBerita(item.status)}` : ""}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="space-y-6">
          <section className="border border-border bg-background">
            <div className="border-b border-border px-5 py-3">
              <h3 className="font-serif text-lg text-foreground">Tindakan cepat</h3>
            </div>
            <ul>
              {PINTASAN.map((item) => {
                const Ikon = item.ikon
                return (
                  <li key={item.href} className="border-b border-border last:border-b-0">
                    <Link
                      href={item.href}
                      className="flex items-center gap-3 px-5 py-3 hover:bg-muted"
                    >
                      <span className="inline-flex size-8 shrink-0 items-center justify-center border border-border bg-muted">
                        <Ikon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-foreground">
                          {item.title}
                        </span>
                        <span className="block text-xs text-muted-foreground">{item.ket}</span>
                      </span>
                      <Plus className="h-4 w-4 shrink-0 text-muted-foreground" />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>

          <section className="border border-border bg-background">
            <div className="border-b border-border px-5 py-3">
              <h3 className="font-serif text-lg text-foreground">Kelengkapan</h3>
            </div>
            <ul className="divide-y divide-border">
              {data.kelengkapan.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-start gap-3 px-5 py-3 hover:bg-muted"
                  >
                    {item.siap ? (
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center bg-primary text-primary-foreground">
                        <Check className="h-3 w-3" />
                      </span>
                    ) : (
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center border border-border text-muted-foreground">
                        <CircleAlert className="h-3 w-3" />
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-foreground">
                        {item.label}
                      </span>
                      <span
                        className={cn(
                          "block text-xs",
                          item.siap ? "text-muted-foreground" : "text-foreground/80"
                        )}
                      >
                        {item.ket}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
