"use client"

import { useState } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { penyakitList } from "@/lib/penyakit"

const TAMPIL_AWAL = 5

export function PenyakitArsip() {
  const terurut = [...penyakitList].sort((a, b) => b.urutan - a.urutan)
  const [terpilih, setTerpilih] = useState(terurut[0] ?? null)
  const [lihatLainnya, setLihatLainnya] = useState(false)

  const daftarTampil = lihatLainnya ? terurut : terurut.slice(0, TAMPIL_AWAL)
  const adaLainnya = terurut.length > TAMPIL_AWAL

  if (penyakitList.length === 0 || !terpilih) {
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
          10 Besar Penyakit
        </h1>
        <div className="mt-8 border border-dashed border-border bg-background px-6 py-16 text-center">
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            Infografis penyakit
          </p>
          <p className="mt-3 font-serif text-xl text-foreground">
            Gambar belum tersedia
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Grafik 10 besar penyakit akan tampil di sini setelah diunggah dari
            dasbor admin.
          </p>
        </div>
      </div>
    )
  }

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
        10 Besar Penyakit
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Infografis disusun secara manual dari rekapitulasi Puskesmas, RSUD,
        apotek, dan klinik. Pilih tahun untuk melihat grafik yang diunggah.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
            Pilih tahun
          </p>
          <ul className="mt-3 flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
            {daftarTampil.map((item) => {
              const aktif = item.id === terpilih.id
              return (
                <li key={item.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setTerpilih(item)}
                    className={cn(
                      "w-full border px-3 py-2 text-left text-sm",
                      aktif
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-background text-foreground hover:bg-muted"
                    )}
                  >
                    <span className="block font-medium">{item.label}</span>
                    <span
                      className={cn(
                        "block text-xs",
                        aktif ? "text-background/80" : "text-muted-foreground"
                      )}
                    >
                      {item.gambar ? "Grafik tersedia" : "Belum diunggah"}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
          {adaLainnya && (
            <button
              type="button"
              onClick={() => setLihatLainnya((nilai) => !nilai)}
              className="mt-2 w-full border border-border bg-background px-3 py-2 text-sm text-foreground hover:bg-muted"
            >
              {lihatLainnya
                ? "Sembunyikan"
                : `Lihat lainnya (${terurut.length - TAMPIL_AWAL})`}
            </button>
          )}
        </aside>

        <div className="lg:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-3 border border-b-0 border-border bg-background px-4 py-3">
            <div>
              <p className="font-serif text-lg text-foreground">{terpilih.judul}</p>
              <p className="text-xs text-muted-foreground">{terpilih.sumber}</p>
            </div>
            {terpilih.gambar && (
              <a
                href={terpilih.gambar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center border border-border px-3 text-sm text-foreground hover:bg-muted"
              >
                Buka gambar
              </a>
            )}
          </div>
          {terpilih.gambar ? (
            <figure className="border border-border bg-muted">
              <div className="overflow-auto">
                <img
                  src={terpilih.gambar}
                  alt={terpilih.judul}
                  className="mx-auto h-auto w-full max-w-full bg-background object-contain"
                />
              </div>
            </figure>
          ) : (
            <div className="border border-dashed border-border bg-background px-6 py-16 text-center">
              <p className="font-serif text-lg text-foreground">
                Grafik {terpilih.label} belum tersedia
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Infografis tahun ini akan tampil setelah diunggah dari dasbor
                admin.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
