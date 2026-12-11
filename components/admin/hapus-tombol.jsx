"use client"

import { useState, useTransition } from "react"
import { Loader2, Trash2 } from "lucide-react"
import { AksiTooltip } from "@/components/admin/aksi-tooltip"
import { toastKonfirmasi, toastError, toastSukses } from "@/components/toast/aksi"
import { tombolKelas } from "@/lib/admin"
import { cn } from "@/lib/utils"

export function HapusTombol({ action, id, label = "Hapus", ikon = false }) {
  const [pending, startTransition] = useTransition()
  const [konfirmasi, setKonfirmasi] = useState(false)
  const sibuk = pending || konfirmasi

  const tombol = (
    <button
      type="submit"
      disabled={sibuk}
      aria-busy={pending}
      aria-label={label}
      className={cn(
        ikon
          ? "inline-flex size-8 items-center justify-center border border-border bg-background text-destructive hover:bg-muted disabled:pointer-events-none disabled:opacity-50"
          : `${tombolKelas} text-destructive disabled:pointer-events-none disabled:opacity-50`
      )}
    >
      {ikon ? (
        pending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Trash2 className="h-4 w-4" />
        )
      ) : (
        label
      )}
    </button>
  )

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault()
        if (sibuk) return
        const formData = new FormData(event.currentTarget)
        setKonfirmasi(true)
        const ya = await toastKonfirmasi({
          pesan: "Hapus data ini? Tindakan ini tidak dapat dibatalkan.",
          ya: "Hapus",
          batal: "Batal",
        })
        setKonfirmasi(false)
        if (!ya) return
        startTransition(async () => {
          const hasil = await action(formData)
          if (hasil?.error) toastError(hasil.error)
          else toastSukses("Data dihapus.")
        })
      }}
    >
      <input type="hidden" name="id" value={id} />
      {ikon ? (
        <AksiTooltip teks={pending ? "Menghapus…" : label}>{tombol}</AksiTooltip>
      ) : (
        tombol
      )}
    </form>
  )
}
