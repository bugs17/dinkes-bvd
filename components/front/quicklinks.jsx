const layanan = [
  {
    title: "Gawat darurat",
    detail: "119 · ambulans dan IGD 24 jam",
    href: "#kontak",
  },
  {
    title: "Puskesmas",
    detail: "Lokasi dan jam buka per distrik",
    href: "#layanan",
  },
  {
    title: "Imunisasi & posyandu",
    detail: "Jadwal di kampung dan kelurahan kerja",
    href: "#layanan",
  },
  {
    title: "RSUD Tanah Merah",
    detail: "Rujukan dan ketersediaan rawat inap",
    href: "#layanan",
  },
]

export function QuickLinks() {
  return (
    <section id="layanan" className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-12">
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <h2 className="font-serif text-xl sm:text-2xl text-foreground">
            Layanan
          </h2>
          <p className="text-xs text-muted-foreground hidden sm:block">
            Yang paling sering ditanyakan
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
          {layanan.map((item) => (
            <li key={item.title} className="border-r border-b border-border">
              <a
                href={item.href}
                className="block p-4 sm:p-5 h-full hover:bg-muted/60"
              >
                <p className="text-sm font-medium text-foreground">{item.title}</p>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  {item.detail}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
