import Link from "next/link"
import { cn } from "@/lib/utils"

export function AdminPaginasi({ halaman, totalHalaman, hrefDasar, query = {} }) {
  if (totalHalaman <= 1) return null

  const buatHref = (nomor) => {
    const params = new URLSearchParams()
    for (const [kunci, nilai] of Object.entries(query)) {
      if (nilai) params.set(kunci, String(nilai))
    }
    if (nomor > 1) params.set("halaman", String(nomor))
    const qs = params.toString()
    return qs ? `${hrefDasar}?${qs}` : hrefDasar
  }

  return (
    <nav
      aria-label="Halaman"
      className="mt-6 flex flex-wrap items-center justify-center gap-2"
    >
      {halaman > 1 && (
        <Link
          href={buatHref(halaman - 1)}
          className="inline-flex h-8 items-center border border-border bg-background px-2.5 text-sm text-foreground hover:bg-muted"
        >
          Sebelumnya
        </Link>
      )}
      {Array.from({ length: totalHalaman }, (_, index) => {
        const nomor = index + 1
        return (
          <Link
            key={nomor}
            href={buatHref(nomor)}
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
          href={buatHref(halaman + 1)}
          className="inline-flex h-8 items-center border border-border bg-background px-2.5 text-sm text-foreground hover:bg-muted"
        >
          Selanjutnya
        </Link>
      )}
    </nav>
  )
}
