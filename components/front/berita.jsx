import Link from "next/link"
import { Reveal } from "@/components/front/reveal"
import { ambilBeritaTerbaru } from "@/lib/berita"
import { ambilPengumumanTeks } from "@/lib/pengumuman"

function BeritaItem({ item }) {
  return (
    <article className="flex gap-4 sm:gap-5 group">
      <Link
        href={`/berita/${item.slug}`}
        className="relative shrink-0 w-[7.5rem] sm:w-44 aspect-[4/3] overflow-hidden bg-background border border-border"
      >
        <img
          src={item.gambar}
          alt=""
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </Link>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
          {item.tanggal}
        </p>
        <h3 className="mt-1 font-serif text-base sm:text-lg leading-snug text-foreground">
          <Link
            href={`/berita/${item.slug}`}
            className="hover:underline underline-offset-4"
          >
            {item.judul}
          </Link>
        </h3>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {item.ringkasan}
        </p>
      </div>
    </article>
  )
}

export async function Berita() {
  const [terbaru, pengumuman] = await Promise.all([
    ambilBeritaTerbaru(3),
    ambilPengumumanTeks(),
  ])

  return (
    <section id="berita" className="bg-muted">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10">
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="font-serif text-xl sm:text-2xl text-foreground">
                Berita
              </h2>
            </Reveal>
            {terbaru.length === 0 ? (
              <p className="mt-6 border-t border-border pt-5 text-sm text-muted-foreground">
                Belum ada berita yang diterbitkan.
              </p>
            ) : (
              <ul className="mt-6 divide-y divide-border border-t border-border">
                {terbaru.map((item, index) => (
                  <Reveal as="li" key={item.slug} delay={index * 90} className="py-5">
                    <BeritaItem item={item} />
                  </Reveal>
                ))}
              </ul>
            )}
            <Reveal delay={280}>
              <Link
                href="/berita"
                className="mt-8 inline-flex items-center border border-border bg-background px-4 py-2 text-sm text-foreground hover:bg-background/80"
              >
                Berita lainnya
              </Link>
            </Reveal>
          </div>

          <aside className="lg:col-span-4">
            <Reveal delay={80}>
              <h2 className="font-serif text-xl sm:text-2xl text-foreground">
                Pengumuman
              </h2>
            </Reveal>
            <Reveal delay={160}>
              {pengumuman.length === 0 ? (
                <p className="mt-6 border border-border bg-background px-4 py-4 text-sm text-muted-foreground">
                  Belum ada pengumuman.
                </p>
              ) : (
                <ul className="mt-6 border border-border bg-background">
                  {pengumuman.map((item) => (
                    <li
                      key={item.id}
                      className="px-4 py-4 text-sm leading-relaxed text-foreground border-b border-border last:border-b-0"
                    >
                      {item.isi || item.judul}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-8 border border-border bg-background p-4 sm:p-5">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                  Call center
                </p>
                <p className="mt-2 font-serif text-2xl text-foreground">119</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Gawat darurat nasional. Untuk administrasi dinas, datang ke
                  kantor di Tanah Merah pada hari kerja.
                </p>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  )
}
