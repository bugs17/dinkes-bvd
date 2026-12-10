"use client"

import { useEffect, useRef, useState } from "react"
import { getDocument, GlobalWorkerOptions, version } from "pdfjs-dist"

GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${version}/build/pdf.worker.min.mjs`

export function PdfNaskah({ src, judul }) {
  const akarRef = useRef(null)
  const [status, setStatus] = useState("memuat")

  useEffect(() => {
    let batal = false

    async function gambarPdf() {
      setStatus("memuat")
      const wadah = akarRef.current
      if (!wadah) return
      wadah.replaceChildren()

      try {
        const dokumen = await getDocument({
          url: src,
          withCredentials: false,
        }).promise
        const lebar = Math.min(wadah.clientWidth || 720, 900)

        for (let nomor = 1; nomor <= dokumen.numPages; nomor += 1) {
          if (batal) return
          const halaman = await dokumen.getPage(nomor)
          const dasar = halaman.getViewport({ scale: 1 })
          const skala = lebar / dasar.width
          const viewport = halaman.getViewport({ scale: skala })
          const kanvas = document.createElement("canvas")
          kanvas.width = viewport.width
          kanvas.height = viewport.height
          kanvas.setAttribute("aria-label", `Halaman ${nomor}`)
          kanvas.className = "mx-auto mb-4 block bg-white shadow-sm"
          kanvas.style.width = `${viewport.width}px`
          kanvas.style.height = `${viewport.height}px`
          const konteks = kanvas.getContext("2d")
          await halaman.render({
            canvas: kanvas,
            canvasContext: konteks,
            viewport,
          }).promise
          wadah.appendChild(kanvas)
        }

        if (!batal) setStatus("siap")
      } catch {
        if (!batal) setStatus("gagal")
      }
    }

    gambarPdf()
    return () => {
      batal = true
    }
  }, [src])

  return (
    <div className="relative h-[calc(100dvh-16rem)] min-h-[32rem] overflow-y-auto border border-border bg-muted p-3 sm:p-5">
      {status === "memuat" && (
        <p className="absolute inset-0 z-10 flex items-center justify-center bg-muted/80 text-sm text-muted-foreground">
          Memuat dokumen…
        </p>
      )}
      {status === "gagal" && (
        <div className="flex h-full items-center justify-center px-6 text-center">
          <div>
            <p className="font-serif text-lg text-foreground">
              Dokumen tidak dapat ditampilkan
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Gunakan tombol unduh untuk membuka berkas PDF.
            </p>
          </div>
        </div>
      )}
      <div ref={akarRef} aria-label={judul} />
    </div>
  )
}
