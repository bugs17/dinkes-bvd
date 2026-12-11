"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { inputKelas } from "@/lib/admin"
import { cn } from "@/lib/utils"

const TAHUN_MIN = 1990

export function PilihTahun({ id, name, nilai, onGanti, disabled = false }) {
  const tahunMax = new Date().getFullYear() + 1
  const [buka, setBuka] = useState(false)
  const [awal, setAwal] = useState(() => Math.floor(nilai / 12) * 12)
  const akar = useRef(null)

  useEffect(() => {
    setAwal(Math.floor(nilai / 12) * 12)
  }, [nilai])

  useEffect(() => {
    if (!buka) return undefined
    const tutup = (event) => {
      if (!akar.current?.contains(event.target)) setBuka(false)
    }
    const escape = (event) => {
      if (event.key === "Escape") setBuka(false)
    }
    document.addEventListener("mousedown", tutup)
    document.addEventListener("keydown", escape)
    return () => {
      document.removeEventListener("mousedown", tutup)
      document.removeEventListener("keydown", escape)
    }
  }, [buka])

  const daftar = Array.from({ length: 12 }, (_, index) => awal + index)

  if (disabled) {
    return (
      <div>
        <input id={id} type="hidden" name={name} value={String(nilai)} />
        <p className={`${inputKelas} cursor-default bg-muted text-muted-foreground`}>
          {nilai}
        </p>
      </div>
    )
  }

  return (
    <div ref={akar} className="relative">
      <input id={id} type="hidden" name={name} value={String(nilai)} />
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={buka}
        aria-controls={`${id}-kalender`}
        onClick={() => setBuka((status) => !status)}
        className={`${inputKelas} text-left`}
      >
        {nilai}
      </button>
      {buka ? (
        <div
          id={`${id}-kalender`}
          role="dialog"
          aria-label="Pilih tahun"
          className="absolute z-30 mt-1 w-full min-w-[14rem] border border-border bg-background p-2 shadow-sm"
        >
          <div className="mb-2 flex items-center justify-between">
            <button
              type="button"
              aria-label="Tahun sebelumnya"
              onClick={() => setAwal((nilaiAwal) => nilaiAwal - 12)}
              className="inline-flex size-8 items-center justify-center text-foreground hover:bg-muted"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <p className="text-xs text-muted-foreground">
              {awal}–{awal + 11}
            </p>
            <button
              type="button"
              aria-label="Tahun berikutnya"
              onClick={() => setAwal((nilaiAwal) => nilaiAwal + 12)}
              className="inline-flex size-8 items-center justify-center text-foreground hover:bg-muted"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {daftar.map((tahun) => {
              const nonaktif = tahun < TAHUN_MIN || tahun > tahunMax
              return (
                <button
                  key={tahun}
                  type="button"
                  disabled={nonaktif}
                  onClick={() => {
                    onGanti(tahun)
                    setBuka(false)
                  }}
                  className={cn(
                    "inline-flex h-8 items-center justify-center text-sm",
                    tahun === nilai
                      ? "bg-foreground text-background"
                      : "text-foreground hover:bg-muted",
                    nonaktif && "pointer-events-none opacity-40"
                  )}
                >
                  {tahun}
                </button>
              )
            })}
          </div>
        </div>
      ) : null}
    </div>
  )
}
