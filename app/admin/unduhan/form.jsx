"use client"

import { useState } from "react"
import { FormDenganToast, useFormPending } from "@/components/toast/form-dengan-toast"
import { toastError } from "@/components/toast/aksi"
import {
  areaKelas,
  inputKelas,
  keInputTanggal,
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

export function UnduhanForm({ action, awal, labelKirim }) {
  const [namaBerkas, setNamaBerkas] = useState("")
  const wajibBerkas = !awal?.berkas

  const gantiBerkas = (event) => {
    const berkas = event.target.files?.[0]
    setNamaBerkas(berkas?.name ?? "")
  }

  const cekKirim = (event) => {
    const form = event.currentTarget
    if (!String(form.judul?.value || "").trim()) {
      event.preventDefault()
      toastError("Judul wajib diisi.")
      return
    }
    if (!String(form.kategori?.value || "").trim()) {
      event.preventDefault()
      toastError("Kategori wajib diisi.")
      return
    }
    if (!String(form.tanggal?.value || "").trim()) {
      event.preventDefault()
      toastError("Tanggal wajib diisi.")
      return
    }
    if (!String(form.ringkasan?.value || "").trim()) {
      event.preventDefault()
      toastError("Ringkasan wajib diisi.")
      return
    }
    if (wajibBerkas && !form.berkas?.files?.length) {
      event.preventDefault()
      toastError("Berkas unduhan wajib diunggah.")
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
        <LabelWajib htmlFor="judul">Judul</LabelWajib>
        <input
          id="judul"
          name="judul"
          required
          defaultValue={awal?.judul ?? ""}
          className={inputKelas}
        />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <LabelWajib htmlFor="kategori">Kategori</LabelWajib>
          <input
            id="kategori"
            name="kategori"
            required
            defaultValue={awal?.kategori ?? "Formulir"}
            className={inputKelas}
          />
        </div>
        <div>
          <LabelWajib htmlFor="tanggal">Tanggal</LabelWajib>
          <input
            id="tanggal"
            name="tanggal"
            type="date"
            required
            defaultValue={awal?.tanggal ? keInputTanggal(awal.tanggal) : ""}
            className={inputKelas}
          />
        </div>
      </div>
      <div>
        <LabelWajib htmlFor="berkas">Berkas</LabelWajib>
        <input
          id="berkas"
          name="berkas"
          type="file"
          accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip,.rtf,.txt,.csv,.odt,.ods,application/pdf"
          required={wajibBerkas}
          onChange={gantiBerkas}
          className="block w-full text-sm text-foreground file:mr-3 file:h-8 file:border file:border-border file:bg-background file:px-3 file:text-sm file:text-foreground hover:file:bg-muted"
        />
        <p className="mt-1 text-xs text-muted-foreground">
          PDF, Word, Excel, PowerPoint, ZIP, atau teks. Maksimal 8 MB. Disimpan
          di uploads/unduhan. Format dan ukuran diisi otomatis dari berkas.
        </p>
        {awal?.berkas && !namaBerkas ? (
          <p className="mt-2 text-sm text-foreground">
            Berkas saat ini:{" "}
            <a
              href={awal.berkas}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              {awal.format} · {awal.ukuran}
            </a>
            . Unggah ulang untuk mengganti.
          </p>
        ) : null}
        {namaBerkas ? (
          <p className="mt-2 text-sm text-foreground">Berkas baru: {namaBerkas}</p>
        ) : null}
      </div>
      <div>
        <LabelWajib htmlFor="ringkasan">Ringkasan</LabelWajib>
        <textarea
          id="ringkasan"
          name="ringkasan"
          required
          defaultValue={awal?.ringkasan ?? ""}
          className={areaKelas}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <TombolKirim label={labelKirim} />
        <a href="/admin/unduhan" className={tombolKelas}>
          Batal
        </a>
        <p className="w-full text-xs text-muted-foreground sm:ml-auto sm:w-auto">
          <span className="text-destructive">*</span> wajib diisi
        </p>
      </div>
    </FormDenganToast>
  )
}
