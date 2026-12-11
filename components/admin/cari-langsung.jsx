"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"
import { inputKelas } from "@/lib/admin"

export function CariLangsung({
  hrefDasar,
  nilaiAwal = "",
  nama = "q",
  placeholder = "Cari…",
  query = {},
}) {
  const router = useRouter()
  const [nilai, setNilai] = useState(nilaiAwal)
  const timer = useRef(null)

  useEffect(() => {
    setNilai(nilaiAwal)
  }, [nilaiAwal])

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  const ganti = (teks) => {
    setNilai(teks)
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      const params = new URLSearchParams()
      for (const [kunci, nilai] of Object.entries(query)) {
        if (nilai) params.set(kunci, String(nilai))
      }
      const kata = teks.trim()
      if (kata) params.set(nama, kata)
      const qs = params.toString()
      router.replace(qs ? `${hrefDasar}?${qs}` : hrefDasar, { scroll: false })
    }, 250)
  }

  return (
    <label className="relative w-full sm:max-w-xs">
      <span className="sr-only">{placeholder}</span>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <input
        type="search"
        value={nilai}
        onChange={(event) => ganti(event.target.value)}
        placeholder={placeholder}
        className={`${inputKelas} pl-9`}
      />
    </label>
  )
}
