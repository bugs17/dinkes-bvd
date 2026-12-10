"use client"

import { useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { posterList } from "@/lib/informasi"
import { Reveal } from "@/components/front/reveal"

export function Informasi() {
  const scrollerRef = useRef(null)

  const scrollByPoster = (direction) => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const poster = scroller.querySelector("[data-poster]")
    const gap = 16
    const amount = (poster?.offsetWidth || 240) + gap
    scroller.scrollBy({ left: direction * amount, behavior: "smooth" })
  }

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
        </div>
        </Reveal>

        <div
          ref={scrollerRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {posterList.map((poster, index) => (
            <Reveal
              as="article"
              key={poster.id}
              data-poster
              delay={index * 70}
              className="snap-start shrink-0 w-[11.5rem] sm:w-[14rem] md:w-[15.5rem] border border-border bg-background"
            >
              <div className="aspect-[3/4] overflow-hidden bg-muted">
                <img
                  src={poster.gambar}
                  alt={poster.judul}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="border-t border-border px-3 py-3">
                <p className="text-sm font-medium text-foreground leading-snug">
                  {poster.judul}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {poster.keterangan}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
