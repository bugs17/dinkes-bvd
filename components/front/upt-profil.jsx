import Link from "next/link"
import { Clock, MapPin, Phone, User } from "lucide-react"

export function UptProfil({
  jejak,
  nama,
  jenis,
  foto,
  alamat,
  telepon,
  jam,
  kepala,
  layanan,
  tentang,
  terkait = [],
  terkaitJudul,
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
      <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        {jejak.map((item, index) => (
          <span key={item.label}>
            {index > 0 && <span className="mx-1.5">/</span>}
            {item.href ? (
              <Link href={item.href} className="hover:underline underline-offset-4">
                {item.label}
              </Link>
            ) : (
              item.label
            )}
          </span>
        ))}
      </p>
      <p className="mt-3 text-[11px] uppercase tracking-wider text-muted-foreground">
        {jenis}
      </p>
      <h1 className="mt-1 font-display text-3xl text-foreground sm:text-4xl">
        {nama}
      </h1>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {foto ? (
            <figure className="border border-border bg-background">
              <img
                src={foto}
                alt={`Foto ${nama}`}
                className="aspect-[16/7] h-auto w-full bg-muted object-cover"
              />
            </figure>
          ) : (
            <div className="border border-dashed border-border bg-background px-6 py-16 text-center">
              <p className="font-serif text-xl text-foreground">
                Gambar belum tersedia
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                Foto UPT akan tampil setelah diunggah dari dasbor admin.
              </p>
            </div>
          )}

          <section className="mt-6 border border-border bg-background px-5 py-6 sm:px-8 sm:py-8">
            <h2 className="font-serif text-xl text-foreground">Tentang</h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/90 sm:text-base">
              {tentang.map((paragraf) => (
                <p key={paragraf}>{paragraf}</p>
              ))}
            </div>
          </section>

          {layanan?.length > 0 && (
            <section className="mt-6 border border-border bg-background px-5 py-6 sm:px-8 sm:py-8">
              <h2 className="font-serif text-xl text-foreground">Layanan</h2>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {layanan.map((item) => (
                  <li
                    key={item}
                    className="border border-border px-2 py-0.5 text-[11px] text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="lg:col-span-4">
          <div className="border border-border bg-background px-5 py-5 lg:sticky lg:top-28">
            <h2 className="font-serif text-lg text-foreground">Informasi</h2>
            <dl className="mt-4 space-y-3 text-sm text-foreground/90">
              <div className="flex gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <div>
                  <dt className="sr-only">Alamat</dt>
                  <dd>{alamat}</dd>
                </div>
              </div>
              <div className="flex gap-2">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <div>
                  <dt className="sr-only">Telepon</dt>
                  <dd>{telepon}</dd>
                </div>
              </div>
              <div className="flex gap-2">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <div>
                  <dt className="sr-only">Jam layanan</dt>
                  <dd>{jam}</dd>
                </div>
              </div>
              {kepala && (
                <div className="flex gap-2">
                  <User className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">
                      Kepala
                    </dt>
                    <dd>{kepala}</dd>
                  </div>
                </div>
              )}
            </dl>
          </div>

          {terkait.length > 0 && (
            <div className="mt-6 border border-border bg-background px-5 py-5">
              <h2 className="font-serif text-lg text-foreground">
                {terkaitJudul}
              </h2>
              <ul className="mt-3 divide-y divide-border border-t border-border">
                {terkait.map((item) => (
                  <li key={item.href} className="py-2.5">
                    <Link
                      href={item.href}
                      className="text-sm text-foreground hover:underline underline-offset-4"
                    >
                      {item.nama}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
