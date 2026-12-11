"use client"

import { useEffect, useState } from "react"
import { PilihTahun } from "@/components/admin/pilih-tahun"
import { FormDenganToast, useFormPending } from "@/components/toast/form-dengan-toast"
import { toastError } from "@/components/toast/aksi"
import {
  inputKelas,
  labelKelas,
  tombolKelas,
  tombolUtamaKelas,
} from "@/lib/admin"
import { judulPenyakitOtomatis, SUMBER_PENYAKIT_BAWAAN } from "@/lib/penyakit-meta"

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

function TombolKirim({ label }) {
  const pending = useFormPending()
  return (
    <button
      type="submit"
      disabled={pending}
      className={`${tombolUtamaKelas} disabled:pointer-events-none disabled:opacity-50`}
    >
      {pending ? "Menyimpan…" : label}
    </button>
  )
}

export function PenyakitForm({ action, awal, labelKirim }) {
  const [tahun, setTahun] = useState(awal?.tahun || new Date().getFullYear())
  const [pratinjau, setPratinjau] = useState(awal?.gambar ?? "")
  const wajibGambar = !awal?.gambar
  const judul = judulPenyakitOtomatis(tahun)

  useEffect(() => {
    return () => {
      if (pratinjau.startsWith("blob:")) URL.revokeObjectURL(pratinjau)
    }
  }, [pratinjau])

  const gantiGambar = (event) => {
    const berkas = event.target.files?.[0]
    if (pratinjau.startsWith("blob:")) URL.revokeObjectURL(pratinjau)
    setPratinjau(berkas ? URL.createObjectURL(berkas) : awal?.gambar ?? "")
  }

  const cekKirim = (event) => {
    const form = event.currentTarget
    const data = new FormData(form)
    if (!String(data.get("tahun") || "").trim()) {
      event.preventDefault()
      toastError("Tahun wajib dipilih.")
      return
    }
    if (wajibGambar && !form.gambar?.files?.length) {
      event.preventDefault()
      toastError("Gambar infografis wajib diunggah.")
    }
  }

  return (
    <FormDenganToast
      action={action}
      encType="multipart/form-data"
      onSubmit={cekKirim}
      className="max-w-3xl space-y-4 border border-border bg-background p-5"
    >
      <div>
        <LabelWajib htmlFor="tahun">Tahun</LabelWajib>
        <PilihTahun
          id="tahun"
          name="tahun"
          nilai={tahun}
          onGanti={setTahun}
          disabled={Boolean(awal?.tahun)}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          {awal?.tahun
            ? "Tahun tidak dapat diubah. Tambah data baru untuk tahun lain."
            : "Pilih tahun dari kalender. Satu infografis per tahun."}
        </p>
      </div>
      <div>
        <label htmlFor="judul" className={labelKelas}>
          Judul
        </label>
        <input
          id="judul"
          type="text"
          readOnly
          tabIndex={-1}
          value={judul}
          className={`${inputKelas} cursor-default bg-muted text-muted-foreground`}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Diisi otomatis dari tahun.
        </p>
      </div>
      <div>
        <LabelWajib htmlFor="sumber">Sumber</LabelWajib>
        <input
          id="sumber"
          name="sumber"
          required
          defaultValue={awal?.sumber ?? SUMBER_PENYAKIT_BAWAAN}
          className={inputKelas}
        />
      </div>
      <div>
        <LabelWajib htmlFor="gambar">Gambar infografis</LabelWajib>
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
          uploads/penyakit.
        </p>
        {pratinjau ? (
          <img
            src={pratinjau}
            alt="Pratinjau infografis"
            className="mt-3 w-full bg-muted object-contain"
          />
        ) : null}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <TombolKirim label={labelKirim} />
        <a href="/admin/penyakit" className={tombolKelas}>
          Batal
        </a>
        <p className="w-full text-xs text-muted-foreground sm:ml-auto sm:w-auto">
          <span className="text-destructive">*</span> wajib diisi
        </p>
      </div>
    </FormDenganToast>
  )
}
