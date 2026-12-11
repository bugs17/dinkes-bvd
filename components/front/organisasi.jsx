import Link from "next/link"

export function Organisasi({ data }) {
  const judul = data?.judul || "Struktur Organisasi"
  const keterangan = data?.keterangan || ""
  const gambar = data?.gambar || ""
  const diunggah = data?.diunggah || ""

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
      {keterangan ? (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {keterangan}
        </p>
      ) : null}

      {gambar ? (
        <figure className="mt-8 border border-border bg-background">
          <div className="overflow-auto">
            <img
              src={gambar}
              alt={judul || "Bagan struktur organisasi Dinas Kesehatan Kabupaten Boven Digoel"}
              className="mx-auto h-auto w-full max-w-full bg-muted object-contain"
            />
          </div>
          {diunggah ? (
            <figcaption className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
              Diperbarui {diunggah}
            </figcaption>
          ) : null}
        </figure>
      ) : (
        <div className="mt-8 border border-dashed border-border bg-background px-6 py-16 text-center">
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            Struktur organisasi
          </p>
          <p className="mt-3 font-serif text-xl text-foreground">
            Gambar belum tersedia
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Bagan struktur organisasi akan tampil di sini setelah berkas diunggah
            dari dasbor admin.
          </p>
        </div>
      )}
    </div>
  )
}
