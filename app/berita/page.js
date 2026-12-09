import Link from "next/link"
import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"
import { beritaList } from "@/lib/berita"

export const metadata = {
  title: "Berita — Dinas Kesehatan Kabupaten Boven Digoel",
  description: "Berita dan kegiatan Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default function BeritaPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Dinas Kesehatan Kabupaten Boven Digoel
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl text-foreground">
            Berita
          </h1>

          <ul className="mt-8 divide-y divide-border border-t border-border">
            {beritaList.map((item) => (
              <li key={item.slug} className="py-6">
                <article className="flex gap-4 sm:gap-6">
                  <div className="relative shrink-0 w-[7.5rem] sm:w-56 aspect-[4/3] overflow-hidden bg-background border border-border">
                    <img
                      src={item.gambar}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                      {item.tanggal}
                    </p>
                    <h2 className="mt-1 font-serif text-lg sm:text-xl leading-snug text-foreground">
                      {item.judul}
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {item.ringkasan}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>

          <p className="mt-10">
            <Link
              href="/"
              className="text-sm text-foreground underline underline-offset-4"
            >
              Kembali ke beranda
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}
