"use client"

import { useEffect, useState } from "react"
import { FormDenganToast, useFormPending } from "@/components/toast/form-dengan-toast"
import { toastError } from "@/components/toast/aksi"
import {
  areaKelas,
  inputKelas,
  labelKelas,
  tombolKelas,
  tombolUtamaKelas,
} from "@/lib/admin"

function LabelWajib({ htmlFor, children }) {
  return (
    <label htmlFor={htmlFor} className={labelKelas}>
      {children}
      <span className="ml-0.5 text-destructive" aria-hidden="true">
        *
      </span>
    </label>
  )
}

function TombolKirim() {
  const pending = useFormPending()
  return (
    <button
      type="submit"
      disabled={pending}
      className={`${tombolUtamaKelas} disabled:pointer-events-none disabled:opacity-50`}
    >
      {pending ? "Menyimpan…" : "Simpan bagan"}
    </button>
  )
}

export function OrganisasiForm({ action, awal }) {
  const [pratinjau, setPratinjau] = useState(awal?.gambar ?? "")
  const [hapusGambar, setHapusGambar] = useState(false)
  const wajibGambar = !awal?.gambar

  useEffect(() => {
    return () => {
      if (pratinjau.startsWith("blob:")) URL.revokeObjectURL(pratinjau)
    }
  }, [pratinjau])

  const gantiGambar = (event) => {
    const berkas = event.target.files?.[0]
    if (pratinjau.startsWith("blob:")) URL.revokeObjectURL(pratinjau)
    setHapusGambar(false)
    setPratinjau(berkas ? URL.createObjectURL(berkas) : awal?.gambar ?? "")
  }

  const cekKirim = (event) => {
    const form = event.currentTarget
    if (!String(form.judul?.value || "").trim()) {
      event.preventDefault()
      toastError("Judul wajib diisi.")
      return
    }
    if (!String(form.keterangan?.value || "").trim()) {
      event.preventDefault()
      toastError("Keterangan wajib diisi.")
      return
    }
    if ((wajibGambar || hapusGambar) && !form.gambar?.files?.length) {
      event.preventDefault()
      toastError("Bagan organisasi wajib diunggah.")
    }
  }

  return (
    <FormDenganToast
      action={action}
      encType="multipart/form-data"
      onSubmit={cekKirim}
      className="max-w-3xl space-y-5 border border-border bg-background p-5"
    >
      <div>
        <LabelWajib htmlFor="judul">Judul</LabelWajib>
        <input
          id="judul"
          name="judul"
          required
          defaultValue={awal?.judul ?? "Struktur Organisasi"}
          className={inputKelas}
        />
      </div>
      <div>
        <LabelWajib htmlFor="keterangan">Keterangan</LabelWajib>
        <textarea
          id="keterangan"
          name="keterangan"
          required
          defaultValue={awal?.keterangan ?? ""}
          className={areaKelas}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Tampil di bawah judul pada halaman organisasi.
        </p>
      </div>
      <div>
        <LabelWajib htmlFor="gambar">Bagan organisasi</LabelWajib>
        <input
          id="gambar"
          name="gambar"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml,.svg"
          required={wajibGambar}
          onChange={gantiGambar}
          className="block w-full text-sm text-foreground file:mr-3 file:h-8 file:border file:border-border file:bg-background file:px-3 file:text-sm file:text-foreground hover:file:bg-muted"
        />
        <p className="mt-1 text-xs text-muted-foreground">
          JPEG, PNG, WEBP, GIF, atau SVG. Maksimal 5 MB. Disimpan di
          uploads/organisasi.
        </p>
        {pratinjau && !hapusGambar ? (
          <img
            src={pratinjau}
            alt="Pratinjau bagan organisasi"
            className="mt-3 w-full bg-muted object-contain"
          />
        ) : null}
        {awal?.gambar ? (
          <label className="mt-3 flex items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              name="hapusGambar"
              value="1"
              checked={hapusGambar}
              onChange={(event) => {
                setHapusGambar(event.target.checked)
                if (event.target.checked && pratinjau.startsWith("blob:")) {
                  URL.revokeObjectURL(pratinjau)
                  setPratinjau("")
                } else if (!event.target.checked && !pratinjau) {
                  setPratinjau(awal.gambar)
                }
              }}
            />
            Hapus bagan dari halaman organisasi
          </label>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <TombolKirim />
        <a
          href="/profil/organisasi"
          className={tombolKelas}
          target="_blank"
          rel="noreferrer"
        >
          Lihat halaman
        </a>
        <p className="w-full text-xs text-muted-foreground sm:ml-auto sm:w-auto">
          <span className="text-destructive">*</span> wajib diisi
        </p>
      </div>
    </FormDenganToast>
  )
}
