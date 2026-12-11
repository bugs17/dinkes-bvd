"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { Reveal } from "@/components/front/reveal"

export function Informasi({ daftar = [] }) {
  const scrollerRef = useRef(null)
  const [aktifId, setAktifId] = useState(null)
  const aktifIndex = daftar.findIndex((item) => item.id === aktifId)
  const aktif = aktifIndex >= 0 ? daftar[aktifIndex] : null

  const scrollByPoster = (direction) => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const poster = scroller.querySelector("[data-poster]")
    const gap = 16
    const amount = (poster?.offsetWidth || 240) + gap
    scroller.scrollBy({ left: direction * amount, behavior: "smooth" })
  }

  useEffect(() => {
    if (!aktif) return undefined
    const onKey = (event) => {
      if (event.key === "Escape") setAktifId(null)
      if (event.key === "ArrowLeft" && aktifIndex > 0) {
        setAktifId(daftar[aktifIndex - 1].id)
      }
      if (event.key === "ArrowRight" && aktifIndex < daftar.length - 1) {
        setAktifId(daftar[aktifIndex + 1].id)
      }
    }
    const sebelumnya = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = sebelumnya
      window.removeEventListener("keydown", onKey)
    }
  }, [aktif, aktifIndex, daftar])

  return (
    <section id="informasi" className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <Reveal>
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl text-foreground">
              Informasi
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Poster dan brosur digital dinas
            </p>
          </div>
          {daftar.length > 0 && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => scrollByPoster(-1)}
                aria-label="Poster sebelumnya"
                className="inline-flex items-center justify-center size-9 border border-border text-foreground hover:bg-muted"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByPoster(1)}
                aria-label="Poster berikutnya"
                className="inline-flex items-center justify-center size-9 border border-border text-foreground hover:bg-muted"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
        </Reveal>

        {daftar.length === 0 ? (
          <p className="border border-dashed border-border bg-muted/40 px-4 py-10 text-center text-sm text-muted-foreground">
            Belum ada poster atau brosur.
          </p>
        ) : (
          <div
            ref={scrollerRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {daftar.map((poster, index) => (
              <Reveal
                as="article"
                key={poster.id}
                data-poster
                delay={index * 70}
                className="snap-start shrink-0 w-[11.5rem] sm:w-[14rem] md:w-[15.5rem] border border-border bg-background"
              >
                <button
                  type="button"
                  onClick={() => setAktifId(poster.id)}
                  aria-label={`Lihat ${poster.judul}`}
                  className="block w-full text-left"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-muted">
                    <img
                      src={poster.gambar}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                    />
                  </div>
                  <div className="border-t border-border px-3 py-3">
                    <p className="text-sm font-medium text-foreground leading-snug">
                      {poster.judul}
                    </p>
                    {poster.isi ? (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {poster.isi}
                      </p>
                    ) : null}
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        )}
      </div>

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
              aria-label="Poster sebelumnya"
              onClick={(event) => {
                event.stopPropagation()
                setAktifId(daftar[aktifIndex - 1].id)
              }}
              className="absolute left-4 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center border border-white/30 bg-black/40 text-white hover:bg-black/60"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}
          {aktifIndex < daftar.length - 1 && (
            <button
              type="button"
              aria-label="Poster berikutnya"
              onClick={(event) => {
                event.stopPropagation()
                setAktifId(daftar[aktifIndex + 1].id)
              }}
              className="absolute right-4 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center border border-white/30 bg-black/40 text-white hover:bg-black/60"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
          <div
            className="flex max-h-[90vh] w-full max-w-5xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={aktif.gambar}
              alt={aktif.judul}
              className="max-h-[80vh] w-auto max-w-full object-contain"
            />
            <p className="mt-3 text-center text-sm text-white">
              {aktif.judul}
              {aktif.isi ? (
                <span className="ml-2 text-white/70">{aktif.isi}</span>
              ) : null}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
