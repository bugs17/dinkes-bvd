import Link from "next/link"
import { profilDinas } from "@/lib/profil-dinas"

export function ProfilDinas() {
  const {
    judul,
    ringkasan,
    foto,
    fotoKeterangan,
    tentang,
    visi,
    misi,
    tugas,
    fungsi,
  } = profilDinas

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
      <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        <Link href="/" className="hover:underline underline-offset-4">
          Beranda
        </Link>
        <span className="mx-1.5">/</span>
        Profil
      </p>
      <h1 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">
        {judul}
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        {ringkasan}
      </p>

      {foto ? (
        <figure className="mt-8 border border-border bg-background">
          <img
            src={foto}
            alt={fotoKeterangan || "Foto Dinas Kesehatan Kabupaten Boven Digoel"}
            className="h-auto w-full object-cover aspect-[16/7] bg-muted"
          />
          {fotoKeterangan && (
            <figcaption className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
              {fotoKeterangan}
            </figcaption>
          )}
        </figure>
      ) : (
        <div className="mt-8 border border-dashed border-border bg-background px-6 py-16 text-center">
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            Foto dinas
          </p>
          <p className="mt-3 font-serif text-xl text-foreground">
            Gambar belum tersedia
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Foto kantor dinas akan tampil di sini setelah berkas diunggah dari
            dasbor admin.
          </p>
        </div>
      )}

      <section className="mt-10 border border-border bg-background px-5 py-6 sm:px-8 sm:py-8">
        <h2 className="font-serif text-xl text-foreground">Tentang dinas</h2>
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/90 sm:text-base">
          {tentang.map((paragraf) => (
            <p key={paragraf}>{paragraf}</p>
          ))}
        </div>
      </section>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="border border-border bg-background px-5 py-6 sm:px-8 sm:py-8">
          <h2 className="font-serif text-xl text-foreground">Visi</h2>
          {visi ? (
            <p className="mt-4 text-sm leading-relaxed text-foreground/90 sm:text-base">
              {visi}
            </p>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">
              Visi belum tersedia.
            </p>
          )}
        </section>
        <section className="border border-border bg-background px-5 py-6 sm:px-8 sm:py-8">
          <h2 className="font-serif text-xl text-foreground">Misi</h2>
          {misi.length > 0 ? (
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-foreground/90 sm:text-base">
              {misi.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">
              Misi belum tersedia.
            </p>
          )}
        </section>
      </div>

      <section className="mt-6 border border-border bg-background px-5 py-6 sm:px-8 sm:py-8">
        <h2 className="font-serif text-xl text-foreground">
          Tugas pokok dan fungsi
        </h2>
        {tugas ? (
          <p className="mt-4 text-sm leading-relaxed text-foreground/90 sm:text-base">
            {tugas}
          </p>
        ) : (
          <p className="mt-4 text-sm text-muted-foreground">
            Tugas pokok belum tersedia.
          </p>
        )}
        {fungsi.length > 0 ? (
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/90 sm:text-base">
            {fungsi.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-muted-foreground">
            Fungsi dinas belum tersedia.
          </p>
        )}
      </section>
    </div>
  )
}
