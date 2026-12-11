"use client"

import toast from "react-hot-toast"
import { inputKelas, tombolKelas, tombolUtamaKelas } from "@/lib/admin"

const kotak =
  "max-w-sm border border-border bg-background p-4 text-sm text-foreground shadow-md"

export function toastSukses(pesan) {
  toast.success(pesan)
}

export function toastPeringatan(pesan) {
  toast(pesan)
}

export function toastError(pesan) {
  toast.error(pesan)
}

export function toastKonfirmasi({
  pesan,
  ya = "Ya",
  batal = "Batal",
} = {}) {
  return new Promise((selesai) => {
    toast.custom(
      (t) => (
        <div className={kotak} role="alertdialog" aria-modal="true">
          <p className="leading-relaxed">{pesan}</p>
          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              className={tombolKelas}
              onClick={() => {
                toast.dismiss(t.id)
                selesai(false)
              }}
            >
              {batal}
            </button>
            <button
              type="button"
              className={tombolUtamaKelas}
              onClick={() => {
                toast.dismiss(t.id)
                selesai(true)
              }}
            >
              {ya}
            </button>
          </div>
        </div>
      ),
      { duration: Infinity, position: "top-center" }
    )
  })
}

export function toastTautan({ nilaiAwal = "https://" } = {}) {
  return new Promise((selesai) => {
    toast.custom(
      (t) => (
        <form
          className={kotak}
          onSubmit={(event) => {
            event.preventDefault()
            const url = String(new FormData(event.currentTarget).get("url") || "").trim()
            toast.dismiss(t.id)
            selesai(url)
          }}
        >
          <p className="mb-2 font-medium">Tautan</p>
          <input
            name="url"
            type="text"
            defaultValue={nilaiAwal}
            autoFocus
            placeholder="https://"
            className={inputKelas}
          />
          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              className={tombolKelas}
              onClick={() => {
                toast.dismiss(t.id)
                selesai(null)
              }}
            >
              Batal
            </button>
            <button type="submit" className={tombolUtamaKelas}>
              Pasang
            </button>
          </div>
        </form>
      ),
      { duration: Infinity, position: "top-center" }
    )
  })
}
