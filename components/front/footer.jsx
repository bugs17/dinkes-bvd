export function Footer() {
  return (
    <footer id="kontak" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div>
          <p className="font-serif text-lg">Dinas Kesehatan</p>
          <p className="mt-1 text-sm text-primary-foreground/80">
            Kabupaten Boven Digoel
          </p>
          <p className="mt-4 text-sm leading-relaxed text-primary-foreground/80">
            Tanah Merah
            <br />
            Papua Selatan
          </p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-wider text-primary-foreground/65">
            Kontak
          </p>
          <ul className="mt-3 space-y-1 text-sm">
            <li>IGD / ambulans: 119</li>
            <li>
              <a
                href="mailto:dinkes@bovendigoelkab.go.id"
                className="hover:underline underline-offset-4 decoration-primary-foreground/30"
              >
                dinkes@bovendigoelkab.go.id
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-wider text-primary-foreground/65">
            Jam layanan kantor
          </p>
          <p className="mt-3 text-sm leading-relaxed">
            Senin–Kamis 08.00–15.00
            <br />
            Jumat 08.00–11.30
          </p>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <p className="mx-auto max-w-6xl px-4 py-4 text-[11px] text-primary-foreground/60">
          © {new Date().getFullYear()} Dinas Kesehatan Kabupaten Boven Digoel
        </p>
      </div>
    </footer>
  )
}
