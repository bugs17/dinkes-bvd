import Link from "next/link"
import { BedDouble, Clock, MapPin, Phone, User } from "lucide-react"
import { UptGaleri } from "@/components/front/upt-galeri"

function UptBedRsud({ bed }) {
  return (
    <section className="mt-6 border border-border bg-background">
      <div className="border-b border-border px-5 py-4 sm:px-8">
        <h2 className="font-serif text-xl text-foreground">
          Ketersediaan tempat tidur
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Data dummy dari {bed.sumber}. Akan diperbarui otomatis setelah
          terintegrasi dengan SIMRS.
        </p>
      </div>
      <div className="grid grid-cols-2 divide-x divide-border border-b border-border">
        <div className="px-5 py-4 sm:px-8">
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
            Bed tersedia
          </p>
          <p className="mt-1 font-display text-3xl text-foreground">
            {bed.bedTersedia}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            dari {bed.bedKapasitas} kapasitas · {bed.bedTerisi} terisi
          </p>
        </div>
        <div className="px-5 py-4 sm:px-8">
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
            Kamar tersedia
          </p>
          <p className="mt-1 font-display text-3xl text-foreground">
            {bed.kamarTersedia}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            dari {bed.kamarKapasitas} kamar · {bed.kamarTerisi} terisi
          </p>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[32rem] text-left text-sm">
          <thead>
            <tr className="border-b border-border text-[11px] uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-2.5 font-medium sm:px-8">Kelas</th>
              <th className="px-3 py-2.5 font-medium">Kamar</th>
              <th className="px-3 py-2.5 font-medium">Kapasitas</th>
              <th className="px-3 py-2.5 font-medium">Terisi</th>
              <th className="px-5 py-2.5 font-medium sm:px-8">Tersedia</th>
            </tr>
          </thead>
          <tbody>
            {bed.kelas.map((item) => (
              <tr key={item.nama} className="border-b border-border last:border-b-0">
                <td className="px-5 py-2.5 text-foreground sm:px-8">{item.nama}</td>
                <td className="px-3 py-2.5 text-foreground/90">{item.kamar}</td>
                <td className="px-3 py-2.5 text-foreground/90">{item.kapasitas}</td>
                <td className="px-3 py-2.5 text-foreground/90">{item.terisi}</td>
                <td className="px-5 py-2.5 sm:px-8">
                  {item.tersedia > 0 ? (
                    <span className="text-foreground">{item.tersedia}</span>
                  ) : (
                    <span className="text-muted-foreground">Penuh</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-border px-5 py-3 text-xs text-muted-foreground sm:px-8">
        Diperbarui {bed.diperbarui}
      </p>
    </section>
  )
}

export function UptProfil({
  jejak,
  nama,
  jenis,
  foto,
  alamat,
  telepon,
  jam,
  kepala,
  layanan = [],
  tentang = [],
  bed,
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
          <UptGaleri foto={foto} nama={nama} />
          {bed && <UptBedRsud bed={bed} />}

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
            {bed && (
              <div className="mb-5 border-b border-border pb-5">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                  SIMRS · ketersediaan
                </p>
                <div className="mt-3 flex items-start gap-2">
                  <BedDouble className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" />
                  <div>
                    <p className="font-display text-3xl leading-none text-foreground">
                      {bed.bedTersedia}
                    </p>
                    <p className="mt-1 text-sm text-foreground/90">bed tersedia</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {bed.kamarTersedia} kamar tersedia dari {bed.kamarKapasitas} kamar
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  Diperbarui {bed.diperbarui}
                </p>
              </div>
            )}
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
