"use client"

import { useState } from "react"
import Link from "next/link"
import { LayoutGrid, Map } from "lucide-react"
import { Navbar } from "@/components/front/navbar"
import { KlinikKecantikanPetaLoader } from "@/components/front/klinik-kecantikan-peta-loader"
import { KlinikKecantikanKartu } from "@/components/front/klinik-kecantikan-kartu"
import { cn } from "@/lib/utils"

export function KlinikKecantikanHalaman() {
  const [mode, setMode] = useState("peta")
  const [klinikIdAwal, setKlinikIdAwal] = useState(null)

  const lihatDiPeta = (id) => {
    setKlinikIdAwal(id)
    setMode("peta")
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <div className="sticky top-0 z-50 bg-background">
        <Navbar sticky={false} />
        <div className="border-b border-border">
          <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-4 py-2.5">
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                <Link href="/" className="hover:underline underline-offset-4">
                  Beranda
                </Link>
                <span className="mx-1.5">/</span>
                Layanan Publik
                <span className="mx-1.5">/</span>
                Rekom Operasional
              </p>
              <h1 className="mt-0.5 font-display text-xl leading-tight text-foreground">
                Klinik Kecantikan
              </h1>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <div
                role="tablist"
                aria-label="Tampilan klinik kecantikan"
                className="inline-flex border border-border"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "peta"}
                  onClick={() => setMode("peta")}
                  className={cn(
                    "inline-flex h-8 items-center gap-1.5 px-2.5 text-xs sm:text-sm",
                    mode === "peta"
                      ? "bg-foreground text-background"
                      : "bg-background text-foreground hover:bg-muted"
                  )}
                >
                  <Map className="h-3.5 w-3.5" />
                  Peta
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "kartu"}
                  onClick={() => setMode("kartu")}
                  className={cn(
                    "inline-flex h-8 items-center gap-1.5 px-2.5 text-xs sm:text-sm",
                    mode === "kartu"
                      ? "bg-foreground text-background"
                      : "bg-background text-foreground hover:bg-muted"
                  )}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  Kartu
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {mode === "peta" ? (
        <main className="relative min-h-[28rem] flex-1 bg-background">
          <div className="absolute inset-0">
            <KlinikKecantikanPetaLoader klinikIdAwal={klinikIdAwal} />
          </div>
        </main>
      ) : (
        <main className="flex-1 bg-muted">
          <KlinikKecantikanKartu onLihatPeta={lihatDiPeta} />
        </main>
      )}
    </div>
  )
}
