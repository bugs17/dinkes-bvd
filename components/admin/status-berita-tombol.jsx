"use client"

import { useState, useTransition } from "react"
import { FilePen, Globe, Loader2 } from "lucide-react"
import { AksiTooltip } from "@/components/admin/aksi-tooltip"
import { toastKonfirmasi, toastError, toastSukses } from "@/components/toast/aksi"
import { aksiIkonKelas, STATUS_DRAF, STATUS_TERBIT } from "@/lib/admin"
import { ubahStatusBerita } from "@/app/admin/berita/actions"

export function StatusBeritaTombol({ id, status, judul }) {
  const [pending, startTransition] = useTransition()
  const [konfirmasi, setKonfirmasi] = useState(false)
  const sibuk = pending || konfirmasi
  const terbit = status === STATUS_TERBIT
  const tujuan = terbit ? STATUS_DRAF : STATUS_TERBIT
  const label = terbit ? "Jadikan draf" : "Terbitkan"
  const Ikon = terbit ? FilePen : Globe

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault()
        if (sibuk) return
        const formData = new FormData(event.currentTarget)
        setKonfirmasi(true)
        const ya = await toastKonfirmasi({
          pesan: terbit
            ? `Ubah “${judul}” menjadi draf? Berita tidak tampil di situs publik.`
            : `Terbitkan “${judul}” ke situs publik?`,
          ya: label,
          batal: "Batal",
        })
        setKonfirmasi(false)
        if (!ya) return
        startTransition(async () => {
          const hasil = await ubahStatusBerita(formData)
          if (hasil?.error) toastError(hasil.error)
          else toastSukses(terbit ? "Berita diubah menjadi draf." : "Berita diterbitkan.")
        })
      }}
    >
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="status" value={tujuan} />
      <AksiTooltip teks={pending ? "Menyimpan…" : label}>
        <button
          type="submit"
          disabled={sibuk}
          aria-busy={pending}
          aria-label={`${label} ${judul}`}
          className={aksiIkonKelas}
        >
          {pending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Ikon className="h-4 w-4" />
          )}
        </button>
      </AksiTooltip>
    </form>
  )
}
