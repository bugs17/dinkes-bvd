"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Download, FileText, Search } from "lucide-react"
import { Paginasi } from "@/components/front/paginasi"
import { Reveal } from "@/components/front/reveal"
import { cn } from "@/lib/utils"

const PER_HALAMAN = 5

export function UnduhanDaftar({ daftar = [] }) {
  const [kategori, setKategori] = useState("Semua")
  const [cari, setCari] = useState("")
  const [halaman, setHalaman] = useState(1)

  const unduhanKategori = useMemo(() => {
    const unik = [...new Set(daftar.map((item) => item.kategori).filter(Boolean))]
    return ["Semua", ...unik]
  }, [daftar])

  const terfilter = useMemo(() => {
    const kata = cari.trim().toLowerCase()
    return daftar.filter((item) => {
      const cocokKategori = kategori === "Semua" || item.kategori === kategori
      if (!cocokKategori) return false
      if (!kata) return true
      const haystack = [item.judul, item.ringkasan, item.kategori, item.format]
        .join(" ")
        .toLowerCase()
      return haystack.includes(kata)
    })
  }, [daftar, kategori, cari])

  const totalHalaman = Math.max(1, Math.ceil(terfilter.length / PER_HALAMAN))
  const halamanAman = Math.min(halaman, totalHalaman)
  const awal = (halamanAman - 1) * PER_HALAMAN
  const tampil = terfilter.slice(awal, awal + PER_HALAMAN)

  const gantiKategori = (nilai) => {
    setKategori(nilai)
    setHalaman(1)
  }

  const gantiCari = (nilai) => {
    setCari(nilai)
    setHalaman(1)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
      <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        <Link href="/" className="hover:underline underline-offset-4">
          Beranda
        </Link>
        <span className="mx-1.5">/</span>
        Publikasi
      </p>
      <h1 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">
        Unduhan
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Formulir, pedoman, dan dokumen lain yang disediakan Dinas Kesehatan
        Kabupaten Boven Digoel.
      </p>

      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Kategori unduhan"
          className="flex flex-wrap gap-2"
        >
          {unduhanKategori.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => gantiKategori(item)}
              className={cn(
                "inline-flex h-8 items-center border px-2.5 text-xs sm:text-sm",
                kategori === item
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-foreground hover:bg-muted"
              )}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="relative w-full lg:max-w-xs">
          <span className="sr-only">Cari unduhan</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={cari}
            onChange={(event) => gantiCari(event.target.value)}
            placeholder="Cari formulir atau dokumen…"
            className="h-8 w-full border border-border bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </label>
      </div>

      {terfilter.length === 0 ? (
        <div className="mt-8 border border-dashed border-border bg-background px-6 py-16 text-center">
          <p className="font-serif text-xl text-foreground">
            {cari.trim()
              ? "Tidak ada berkas yang cocok"
              : "Belum ada berkas pada kategori ini"}
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            {cari.trim()
              ? "Coba kata kunci lain atau pilih kategori Semua."
              : "Dokumen akan tampil setelah diunggah dari dasbor admin."}
          </p>
        </div>
      ) : (
        <>
          <ul className="mt-6 divide-y divide-border border border-border bg-background">
            {tampil.map((item, index) => (
              <Reveal as="li" key={item.id} delay={index * 40}>
                <article className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                  <div className="flex min-w-0 gap-3">
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                    <div className="min-w-0">
                      <h2 className="font-serif text-lg leading-snug text-foreground">
                        {item.judul}
                      </h2>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {item.ringkasan}
                      </p>
                      <p className="mt-2 text-[11px] uppercase tracking-wider text-muted-foreground">
                        {item.kategori}
                        <span className="mx-1.5">·</span>
                        {item.format}
                        <span className="mx-1.5">·</span>
                        {item.ukuran}
                        <span className="mx-1.5">·</span>
                        {item.tanggal}
                      </p>
                    </div>
                  </div>
                  <a
                    href={item.berkas}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 border border-border bg-background px-3 text-sm text-foreground hover:bg-muted"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Unduh
                  </a>
                </article>
              </Reveal>
            ))}
          </ul>
          <Paginasi
            halaman={halamanAman}
            totalHalaman={totalHalaman}
            onGanti={setHalaman}
            label="Halaman unduhan"
          />
        </>
      )}
    </div>
  )
}
