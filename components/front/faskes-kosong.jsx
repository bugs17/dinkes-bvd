export function FaskesKartuKosong({ label }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
      <div className="border border-dashed border-border bg-background px-6 py-16 text-center">
        <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          Rekom operasional
        </p>
        <p className="mt-3 font-serif text-xl text-foreground">
          Belum ada {label} terdaftar
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          Saat ada {label} yang sudah mendapat rekomendasi operasional, datanya
          akan tampil dalam daftar ini.
        </p>
      </div>
    </div>
  )
}

export function FaskesPetaKosong({ label }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-[500] flex items-center justify-center p-4">
      <div className="max-w-sm border border-border bg-background/95 px-5 py-4 text-center shadow-sm">
        <p className="font-serif text-base text-foreground">
          Belum ada {label} terdaftar
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          Peta tetap menampilkan wilayah. Pin akan muncul setelah ada data{" "}
          {label}.
        </p>
      </div>
    </div>
  )
}
