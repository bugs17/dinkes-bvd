import Link from "next/link"
import { notFound } from "next/navigation"
import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"
import { BeritaAksi } from "@/components/front/berita-aksi"
import {
  ambilBeritaBySlug,
  ambilBeritaRekomendasi,
  STATUS_DRAF,
} from "@/lib/berita"

export const dynamic = "force-dynamic"

export async function generateMetadata({ params }) {
  const { slug } = await params
  const item = await ambilBeritaBySlug(slug)
  if (!item) {
    return { title: "Berita tidak ditemukan" }
  }
  return {
    title: `${item.judul} — Dinas Kesehatan Kabupaten Boven Digoel`,
    description: item.ringkasan,
  }
}

export default async function BeritaDetailPage({ params }) {
  const { slug } = await params
  const item = await ambilBeritaBySlug(slug)

  if (!item) notFound()

  const rekomendasi = await ambilBeritaRekomendasi(item.slug)
  const draf = item.status === STATUS_DRAF

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            <Link href="/" className="hover:underline underline-offset-4">
              Beranda
            </Link>
            <span className="mx-1.5">/</span>
            <Link href="/berita" className="hover:underline underline-offset-4">
              Berita
            </Link>
          </p>

          {draf && (
            <p className="mt-4 border border-border bg-muted px-3 py-2 text-sm text-muted-foreground">
              Ini draf. Belum tampil di daftar berita publik.
            </p>
          )}

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <article className="lg:col-span-8">
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                {item.tanggal}
              </p>
              <h1 className="mt-2 font-display text-3xl leading-tight text-foreground sm:text-4xl">
                {item.judul}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {item.ringkasan}
              </p>
              <BeritaAksi judul={item.judul} kunjungan={item.kunjungan} />
              <div className="mt-8 aspect-[16/9] overflow-hidden border border-border bg-muted">
                <img
                  src={item.gambar}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
              <div
                className="mt-8 space-y-4 text-base leading-relaxed text-foreground [&_a]:underline [&_a]:underline-offset-4 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5"
                dangerouslySetInnerHTML={{ __html: item.isi }}
              />
              <p className="mt-10">
                <Link
                  href="/berita"
                  className="text-sm text-foreground underline underline-offset-4"
                >
                  Kembali
                </Link>
              </p>
            </article>

            <aside className="lg:col-span-4">
              <div className="border border-border bg-muted/40 p-4 lg:sticky lg:top-28">
                <h2 className="font-serif text-lg text-foreground">
                  Rekomendasi berita
                </h2>
                {rekomendasi.length === 0 ? (
                  <p className="mt-3 text-sm text-muted-foreground">
                    Belum ada berita lain.
                  </p>
                ) : (
                  <ul className="mt-4 divide-y divide-border border-t border-border">
                    {rekomendasi.map((berita) => (
                      <li key={berita.slug} className="py-3">
                        <Link
                          href={`/berita/${berita.slug}`}
                          className="flex gap-3 group"
                        >
                          <span className="relative w-20 shrink-0 aspect-[4/3] overflow-hidden bg-background border border-border">
                            <img
                              src={berita.gambar}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-[11px] uppercase tracking-wider text-muted-foreground">
                              {berita.tanggal}
                            </span>
                            <span className="mt-0.5 block font-serif text-sm leading-snug text-foreground group-hover:underline underline-offset-4">
                              {berita.judul}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
