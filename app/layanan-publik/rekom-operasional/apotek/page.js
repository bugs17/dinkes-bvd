import Link from "next/link"
import { ApotekPetaLoader } from "@/components/front/apotek-peta-loader"
import { Footer } from "@/components/front/footer"
import { Navbar } from "@/components/front/navbar"

export const metadata = {
  title: "Apotek — Rekom Operasional — Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Peta apotek yang terdaftar di Dinas Kesehatan Kabupaten Boven Digoel.",
}

export default function ApotekPage() {
  return (
    <>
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
                  Apotek
                </h1>
              </div>
              <p className="hidden max-w-xs text-right text-xs leading-snug text-muted-foreground sm:block">
                Pin menandai apotek terdaftar. Klik pin untuk profil dan foto.
              </p>
            </div>
          </div>
        </div>
        <main className="relative min-h-[28rem] flex-1 bg-background">
          <div className="absolute inset-0">
            <ApotekPetaLoader />
          </div>
        </main>
      </div>
      <Footer />
    </>
  )
}
