import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

export function Paginasi({ halaman, totalHalaman, onGanti, label }) {
  if (totalHalaman <= 1) return null

  return (
    <nav
      aria-label={label}
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        disabled={halaman <= 1}
        onClick={() => onGanti(Math.max(1, halaman - 1))}
        className="inline-flex h-8 items-center gap-1 border border-border bg-background px-2.5 text-sm text-foreground hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
      >
        <ChevronLeft className="h-3.5 w-3.5" />
        Sebelumnya
      </button>
      {Array.from({ length: totalHalaman }, (_, index) => {
        const nomor = index + 1
        return (
          <button
            key={nomor}
            type="button"
            aria-current={nomor === halaman ? "page" : undefined}
            onClick={() => onGanti(nomor)}
            className={cn(
              "inline-flex size-8 items-center justify-center border text-sm",
              nomor === halaman
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-background text-foreground hover:bg-muted"
            )}
          >
            {nomor}
          </button>
        )
      })}
      <button
        type="button"
        disabled={halaman >= totalHalaman}
        onClick={() => onGanti(Math.min(totalHalaman, halaman + 1))}
        className="inline-flex h-8 items-center gap-1 border border-border bg-background px-2.5 text-sm text-foreground hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
      >
        Selanjutnya
        <ChevronRight className="h-3.5 w-3.5" />
      </button>
    </nav>
  )
}
