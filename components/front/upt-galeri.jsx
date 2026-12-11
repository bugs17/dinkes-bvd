"use client"

import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const INTERVAL_MS = 6500

export function UptGaleri({
  foto,
  nama,
  keterangan,
  kosongJudul = "Gambar belum tersedia",
  kosongDeskripsi = "Foto UPT akan tampil setelah diunggah dari dasbor admin.",
}) {
  const daftar = (Array.isArray(foto) ? foto : foto ? [foto] : []).filter(Boolean)
  const [index, setIndex] = useState(0)
  const [reduceMotion, setReduceMotion] = useState(false)
  const banyak = daftar.length > 1

  useEffect(() => {
    setIndex(0)
  }, [daftar.join("|")])

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduceMotion(media.matches)
    const onChange = () => setReduceMotion(media.matches)
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    if (!banyak || reduceMotion) return undefined
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % daftar.length)
    }, INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [banyak, reduceMotion, daftar.length])

  if (daftar.length === 0) {
    return (
      <div className="border border-dashed border-border bg-background px-6 py-16 text-center">
        <p className="font-serif text-xl text-foreground">{kosongJudul}</p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          {kosongDeskripsi}
        </p>
      </div>
    )
  }

  const prev = () => setIndex((current) => (current - 1 + daftar.length) % daftar.length)
  const next = () => setIndex((current) => (current + 1) % daftar.length)

  return (
    <figure className="border border-border bg-background">
      <div className="relative aspect-[16/7] overflow-hidden bg-muted">
        {daftar.map((src, i) => (
          <img
            key={`${src}-${i}`}
            src={src}
            alt={
              banyak
                ? `Foto ${i + 1} dari ${daftar.length}, ${nama}`
                : `Foto ${nama}`
            }
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              opacity: i === index ? 1 : 0,
              transition: reduceMotion ? "none" : "opacity 0.8s ease-in-out",
            }}
          />
        ))}
        {banyak && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Foto sebelumnya"
              className="absolute left-2 top-1/2 z-10 inline-flex size-8 -translate-y-1/2 items-center justify-center border border-border bg-background/90 text-foreground hover:bg-background"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Foto berikutnya"
              className="absolute right-2 top-1/2 z-10 inline-flex size-8 -translate-y-1/2 items-center justify-center border border-border bg-background/90 text-foreground hover:bg-background"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="absolute bottom-2 left-0 right-0 z-10 flex justify-center gap-1.5">
              {daftar.map((src, i) => (
                <button
                  key={`${src}-dot`}
                  type="button"
                  aria-label={`Foto ${i + 1}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => setIndex(i)}
                  className={
                    i === index
                      ? "h-1.5 w-5 bg-background"
                      : "h-1.5 w-1.5 bg-background/55 hover:bg-background/80"
                  }
                />
              ))}
            </div>
          </>
        )}
      </div>
      {(keterangan || banyak) && (
        <figcaption className="border-t border-border px-4 py-2 text-xs text-muted-foreground">
          {keterangan ? (
            <span>{keterangan}</span>
          ) : null}
          {banyak ? (
            <span className={keterangan ? "ml-2 text-muted-foreground/80" : undefined}>
              {index + 1} / {daftar.length}
            </span>
          ) : null}
        </figcaption>
      )}
    </figure>
  )
}
