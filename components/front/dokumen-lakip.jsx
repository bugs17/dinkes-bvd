"use client"

import { useState } from "react"
import Link from "next/link"
import { getLakipTerbaru, lakipList } from "@/lib/lakip"
import { PdfNaskah } from "@/components/front/pdf-naskah"
import { cn } from "@/lib/utils"

function DokumenKosong() {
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
        Dokumen LAKIP
      </h1>
      <div className="mt-8 border border-dashed border-border bg-background px-6 py-16 text-center">
        <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          Laporan kinerja
        </p>
        <p className="mt-3 font-serif text-xl text-foreground">
          Dokumen belum tersedia
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          File LAKIP akan tampil di sini setelah diunggah dari dasbor admin.
        </p>
      </div>
    </div>
  )
}

const TAMPIL_AWAL = 5

export function DokumenLakip() {
  const terbaru = getLakipTerbaru()
  const [terpilih, setTerpilih] = useState(terbaru)
  const [lihatLainnya, setLihatLainnya] = useState(false)

  const terurut = [...lakipList].sort((a, b) => b.tahun - a.tahun)
  const daftarTampil = lihatLainnya ? terurut : terurut.slice(0, TAMPIL_AWAL)
  const adaLainnya = terurut.length > TAMPIL_AWAL

  if (lakipList.length === 0 || !terpilih) {
    return <DokumenKosong />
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
        Dokumen LAKIP
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Laporan Kinerja Instansi Pemerintah Dinas Kesehatan Kabupaten Boven
        Digoel. Pilih tahun untuk melihat laporan sebelumnya.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
            Pilih tahun
          </p>
          <ul className="mt-3 flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
            {daftarTampil.map((item) => {
              const aktif = item.tahun === terpilih.tahun
              return (
                <li key={item.tahun} className="shrink-0">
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
                    <span className="block font-medium">{item.tahun}</span>
                    <span
                      className={cn(
                        "block text-xs",
                        aktif ? "text-background/80" : "text-muted-foreground"
                      )}
                    >
                      {item.judul}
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
              <p className="text-xs text-muted-foreground">
                Laporan Kinerja Instansi Pemerintah
              </p>
            </div>
            <a
              href={terpilih.berkas}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center border border-border px-3 text-sm text-foreground hover:bg-muted"
            >
              Unduh PDF
            </a>
          </div>
          {terpilih.berkas ? (
            <PdfNaskah
              key={terpilih.berkas}
              src={terpilih.berkas}
              judul={terpilih.judul}
            />
          ) : (
            <div className="border border-dashed border-border bg-background px-6 py-16 text-center">
              <p className="font-serif text-lg text-foreground">
                Berkas tahun {terpilih.tahun} belum tersedia
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                File PDF akan tampil setelah diunggah dari dasbor admin.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
