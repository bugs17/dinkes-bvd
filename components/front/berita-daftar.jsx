"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { beritaList, urutkanBerita } from "@/lib/berita"
import { Reveal } from "@/components/front/reveal"
import { cn } from "@/lib/utils"

const PER_HALAMAN = 6

export function BeritaDaftar() {
  const [urut, setUrut] = useState("terbaru")
  const [halaman, setHalaman] = useState(1)

  const terurut = useMemo(() => urutkanBerita(beritaList, urut), [urut])
  const totalHalaman = Math.max(1, Math.ceil(terurut.length / PER_HALAMAN))
  const halamanAman = Math.min(halaman, totalHalaman)
  const awal = (halamanAman - 1) * PER_HALAMAN
  const tampil = terurut.slice(awal, awal + PER_HALAMAN)

  const gantiUrut = (nilai) => {
    setUrut(nilai)
    setHalaman(1)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Dinas Kesehatan Kabupaten Boven Digoel
          </p>
          <h1 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">
            Berita
          </h1>
        </div>
        <div
          role="group"
          aria-label="Urutan berita"
          className="inline-flex border border-border"
        >
          <button
            type="button"
            onClick={() => gantiUrut("terbaru")}
            className={cn(
              "inline-flex h-8 items-center px-2.5 text-xs sm:text-sm",
              urut === "terbaru"
                ? "bg-foreground text-background"
                : "bg-background text-foreground hover:bg-muted"
            )}
          >
            Terbaru
          </button>
          <button
            type="button"
            onClick={() => gantiUrut("terlama")}
            className={cn(
              "inline-flex h-8 items-center px-2.5 text-xs sm:text-sm",
              urut === "terlama"
                ? "bg-foreground text-background"
                : "bg-background text-foreground hover:bg-muted"
            )}
          >
            Terlama
          </button>
        </div>
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tampil.map((item, index) => (
          <Reveal as="li" key={item.slug} delay={index * 50}>
            <article className="flex h-full flex-col border border-border bg-background">
              <Link
                href={`/berita/${item.slug}`}
                className="aspect-[4/3] overflow-hidden bg-muted"
              >
                <img
                  src={item.gambar}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </Link>
              <div className="flex flex-1 flex-col px-4 py-4">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                  {item.tanggal}
                </p>
                <h2 className="mt-1 font-serif text-lg leading-snug text-foreground">
                  <Link
                    href={`/berita/${item.slug}`}
                    className="hover:underline underline-offset-4"
                  >
                    {item.judul}
                  </Link>
                </h2>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {item.ringkasan}
                </p>
                <Link
                  href={`/berita/${item.slug}`}
                  className="mt-4 inline-flex text-sm text-foreground underline underline-offset-4"
                >
                  Baca selengkapnya
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>

      {totalHalaman > 1 && (
        <nav
          aria-label="Halaman berita"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            disabled={halamanAman <= 1}
            onClick={() => setHalaman((nilai) => Math.max(1, nilai - 1))}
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
                aria-current={nomor === halamanAman ? "page" : undefined}
                onClick={() => setHalaman(nomor)}
                className={cn(
                  "inline-flex size-8 items-center justify-center border text-sm",
                  nomor === halamanAman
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
            disabled={halamanAman >= totalHalaman}
            onClick={() =>
              setHalaman((nilai) => Math.min(totalHalaman, nilai + 1))
            }
            className="inline-flex h-8 items-center gap-1 border border-border bg-background px-2.5 text-sm text-foreground hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
          >
            Selanjutnya
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </nav>
      )}
    </div>
  )
}
