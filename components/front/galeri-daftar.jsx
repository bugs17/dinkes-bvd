"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react"
import { Paginasi } from "@/components/front/paginasi"
import { Reveal } from "@/components/front/reveal"
import { galeriFilter, galeriList } from "@/lib/galeri"
import { cn } from "@/lib/utils"

const PER_HALAMAN = 6

function thumbnail(item) {
  return item.jenis === "video" ? item.thumbnail || item.src : item.src
}

export function GaleriDaftar() {
  const [filter, setFilter] = useState("Semua")
  const [halaman, setHalaman] = useState(1)
  const [aktifId, setAktifId] = useState(null)

  const terfilter = useMemo(() => {
    const terurut = [...galeriList].sort((a, b) =>
      b.tanggalIso.localeCompare(a.tanggalIso)
    )
    if (filter === "Semua") return terurut
    const jenis = filter === "Video" ? "video" : "foto"
    return terurut.filter((item) => item.jenis === jenis)
  }, [filter])

  const totalHalaman = Math.max(1, Math.ceil(terfilter.length / PER_HALAMAN))
  const halamanAman = Math.min(halaman, totalHalaman)
  const awal = (halamanAman - 1) * PER_HALAMAN
  const tampil = terfilter.slice(awal, awal + PER_HALAMAN)

  const aktifIndex = tampil.findIndex((item) => item.id === aktifId)
  const aktif = aktifIndex >= 0 ? tampil[aktifIndex] : null

  useEffect(() => {
    if (!aktif) return undefined
    const onKey = (event) => {
      if (event.key === "Escape") setAktifId(null)
      if (event.key === "ArrowLeft" && aktifIndex > 0) {
        setAktifId(tampil[aktifIndex - 1].id)
      }
      if (event.key === "ArrowRight" && aktifIndex < tampil.length - 1) {
        setAktifId(tampil[aktifIndex + 1].id)
      }
    }
    const sebelumnya = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = sebelumnya
      window.removeEventListener("keydown", onKey)
    }
  }, [aktif, aktifIndex, tampil])

  const gantiFilter = (nilai) => {
    setFilter(nilai)
    setHalaman(1)
    setAktifId(null)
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
        Galeri
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Dokumentasi kegiatan Dinas Kesehatan Kabupaten Boven Digoel dalam bentuk
        foto dan video.
      </p>

      <div
        role="group"
        aria-label="Jenis galeri"
        className="mt-8 inline-flex border border-border"
      >
        {galeriFilter.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => gantiFilter(item)}
            className={cn(
              "inline-flex h-8 items-center px-2.5 text-xs sm:text-sm",
              filter === item
                ? "bg-foreground text-background"
                : "bg-background text-foreground hover:bg-muted"
            )}
          >
            {item}
          </button>
        ))}
      </div>

      {terfilter.length === 0 ? (
        <div className="mt-8 border border-dashed border-border bg-background px-6 py-16 text-center">
          <p className="font-serif text-xl text-foreground">
            Galeri masih kosong
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Foto dan video akan tampil setelah diunggah dari dasbor admin.
          </p>
        </div>
      ) : (
        <>
          <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tampil.map((item, index) => (
              <Reveal as="li" key={item.id} delay={index * 40}>
                <button
                  type="button"
                  onClick={() => setAktifId(item.id)}
                  className="group flex h-full w-full flex-col border border-border bg-background text-left"
                >
                  <span className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <img
                      src={thumbnail(item)}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    {item.jenis === "video" && (
                      <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                        <span className="inline-flex size-10 items-center justify-center border border-white/80 bg-black/40 text-white">
                          <Play className="h-4 w-4 fill-current" />
                        </span>
                      </span>
                    )}
                  </span>
                  <span className="flex flex-1 flex-col px-4 py-4">
                    <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
                      {item.jenis === "video" ? "Video" : "Foto"}
                      <span className="mx-1.5">·</span>
                      {item.tanggal}
                    </span>
                    <span className="mt-1 font-serif text-lg leading-snug text-foreground">
                      {item.judul}
                    </span>
                  </span>
                </button>
              </Reveal>
            ))}
          </ul>
          <Paginasi
            halaman={halamanAman}
            totalHalaman={totalHalaman}
            onGanti={setHalaman}
            label="Halaman galeri"
          />
        </>
      )}

      {aktif && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={aktif.judul}
          onClick={() => setAktifId(null)}
        >
          <button
            type="button"
            aria-label="Tutup"
            onClick={() => setAktifId(null)}
            className="absolute right-4 top-4 inline-flex size-9 items-center justify-center border border-white/30 bg-black/40 text-white hover:bg-black/60"
          >
            <X className="h-4 w-4" />
          </button>
          {aktifIndex > 0 && (
            <button
              type="button"
              aria-label="Sebelumnya"
              onClick={(event) => {
                event.stopPropagation()
                setAktifId(tampil[aktifIndex - 1].id)
              }}
              className="absolute left-4 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center border border-white/30 bg-black/40 text-white hover:bg-black/60"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}
          {aktifIndex < tampil.length - 1 && (
            <button
              type="button"
              aria-label="Berikutnya"
              onClick={(event) => {
                event.stopPropagation()
                setAktifId(tampil[aktifIndex + 1].id)
              }}
              className="absolute right-4 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center border border-white/30 bg-black/40 text-white hover:bg-black/60"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
          <div
            className="w-full max-w-4xl"
            onClick={(event) => event.stopPropagation()}
          >
            {aktif.jenis === "video" ? (
              <video
                key={aktif.id}
                src={aktif.src}
                controls
                autoPlay
                className="max-h-[75vh] w-full bg-black"
              />
            ) : (
              <img
                src={aktif.src}
                alt={aktif.judul}
                className="max-h-[75vh] w-full object-contain"
              />
            )}
            <p className="mt-3 text-sm text-white">
              {aktif.judul}
              <span className="ml-2 text-white/70">{aktif.tanggal}</span>
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
