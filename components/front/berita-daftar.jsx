import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Reveal } from "@/components/front/reveal"
import { PER_HALAMAN_PUBLIK } from "@/lib/berita"
import { cn } from "@/lib/utils"

function hrefBerita({ urut, halaman }) {
  const params = new URLSearchParams()
  if (urut === "terlama") params.set("urut", "terlama")
  if (halaman > 1) params.set("halaman", String(halaman))
  const qs = params.toString()
  return qs ? `/berita?${qs}` : "/berita"
}

export function BeritaDaftar({ daftar, urut, halaman, total, totalHalaman }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Dinas Kesehatan Kabupaten Boven Digoel
          </p>
          <h1 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">
            Berita
          </h1>
        </div>
        <div
          role="group"
          aria-label="Urutan berita"
          className="inline-flex border border-border"
        >
          <Link
            href={hrefBerita({ urut: "terbaru", halaman: 1 })}
            className={cn(
              "inline-flex h-8 items-center px-2.5 text-xs sm:text-sm",
              urut === "terbaru"
                ? "bg-foreground text-background"
                : "bg-background text-foreground hover:bg-muted"
            )}
          >
            Terbaru
          </Link>
          <Link
            href={hrefBerita({ urut: "terlama", halaman: 1 })}
            className={cn(
              "inline-flex h-8 items-center px-2.5 text-xs sm:text-sm",
              urut === "terlama"
                ? "bg-foreground text-background"
                : "bg-background text-foreground hover:bg-muted"
            )}
          >
            Terlama
          </Link>
        </div>
      </div>

      {daftar.length === 0 ? (
        <div className="mt-8 border border-dashed border-border bg-background px-6 py-16 text-center">
          <p className="font-serif text-xl text-foreground">Belum ada berita</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Berita yang sudah diterbitkan akan tampil di halaman ini.
          </p>
        </div>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {daftar.map((item, index) => (
            <Reveal as="li" key={item.slug} delay={index * 50}>
              <article className="flex h-full flex-col border border-border bg-background">
                <Link
                  href={`/berita/${item.slug}`}
                  className="aspect-[4/3] overflow-hidden bg-muted"
                >
                  <img
                    src={item.gambar}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex flex-1 flex-col px-4 py-4">
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                    {item.tanggal}
                  </p>
                  <h2 className="mt-1 font-serif text-lg leading-snug text-foreground">
                    <Link
                      href={`/berita/${item.slug}`}
                      className="hover:underline underline-offset-4"
                    >
                      {item.judul}
                    </Link>
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {item.ringkasan}
                  </p>
                  <Link
                    href={`/berita/${item.slug}`}
                    className="mt-4 inline-flex text-sm text-foreground underline underline-offset-4"
                  >
                    Baca selengkapnya
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      )}

      {daftar.length > 0 && (
        <p className="mt-8 text-center text-xs text-muted-foreground">
          Menampilkan {(halaman - 1) * PER_HALAMAN_PUBLIK + 1}–
          {(halaman - 1) * PER_HALAMAN_PUBLIK + daftar.length} dari {total} berita
        </p>
      )}

      {totalHalaman > 1 && (
        <nav
          aria-label="Halaman berita"
          className="mt-6 flex flex-wrap items-center justify-center gap-2"
        >
          {halaman > 1 && (
            <Link
              href={hrefBerita({ urut, halaman: halaman - 1 })}
              className="inline-flex h-8 items-center gap-1 border border-border bg-background px-2.5 text-sm text-foreground hover:bg-muted"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Sebelumnya
            </Link>
          )}
          {Array.from({ length: totalHalaman }, (_, index) => {
            const nomor = index + 1
            return (
              <Link
                key={nomor}
                href={hrefBerita({ urut, halaman: nomor })}
                aria-current={nomor === halaman ? "page" : undefined}
                className={cn(
                  "inline-flex size-8 items-center justify-center border text-sm",
                  nomor === halaman
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background text-foreground hover:bg-muted"
                )}
              >
                {nomor}
              </Link>
            )
          })}
          {halaman < totalHalaman && (
            <Link
              href={hrefBerita({ urut, halaman: halaman + 1 })}
              className="inline-flex h-8 items-center gap-1 border border-border bg-background px-2.5 text-sm text-foreground hover:bg-muted"
            >
              Selanjutnya
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </nav>
      )}
    </div>
  )
}
