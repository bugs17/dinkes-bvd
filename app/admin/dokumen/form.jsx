"use client"

import { useState } from "react"
import { PilihTahun } from "@/components/admin/pilih-tahun"
import { FormDenganToast, useFormPending } from "@/components/toast/form-dengan-toast"
import { toastError } from "@/components/toast/aksi"
import {
  inputKelas,
  labelKelas,
  tombolKelas,
  tombolUtamaKelas,
} from "@/lib/admin"
import { JENIS_DOKUMEN, judulDokumenOtomatis, urutanDariLabel } from "@/lib/dokumen-jenis"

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

function tahunAwal(awal) {
  return urutanDariLabel(awal?.label) || Number(awal?.urutan) || new Date().getFullYear()
}

export function DokumenForm({ action, awal, labelKirim }) {
  const [jenis, setJenis] = useState(awal?.jenis ?? "lakip")
  const [tahun, setTahun] = useState(tahunAwal(awal))
  const [namaBerkas, setNamaBerkas] = useState("")
  const wajibBerkas = !awal?.berkas
  const judul = judulDokumenOtomatis(jenis, tahun)

  const gantiBerkas = (event) => {
    setNamaBerkas(event.target.files?.[0]?.name ?? "")
  }

  const cekKirim = (event) => {
    const form = event.currentTarget
    if (!String(form.jenis?.value || "").trim()) {
      event.preventDefault()
      toastError("Jenis dokumen wajib dipilih.")
      return
    }
    if (!String(new FormData(form).get("tahun") || "").trim()) {
      event.preventDefault()
      toastError("Tahun wajib dipilih.")
      return
    }
    if (wajibBerkas && !form.berkas?.files?.length) {
      event.preventDefault()
      toastError("Berkas PDF wajib diunggah.")
    }
  }

  return (
    <FormDenganToast
      action={action}
      encType="multipart/form-data"
      onSubmit={cekKirim}
      className="max-w-3xl space-y-4 border border-border bg-background p-5"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <LabelWajib htmlFor="jenis">Jenis</LabelWajib>
          <select
            id="jenis"
            name="jenis"
            value={jenis}
            onChange={(event) => setJenis(event.target.value)}
            className={inputKelas}
          >
            {JENIS_DOKUMEN.map((item) => (
              <option key={item.nilai} value={item.nilai}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <LabelWajib htmlFor="tahun">Tahun</LabelWajib>
          <PilihTahun id="tahun" name="tahun" nilai={tahun} onGanti={setTahun} />
          <p className="mt-1 text-xs text-muted-foreground">
            Pilih tahun dari kalender. Urutan tampil mengikuti tahun ini.
          </p>
        </div>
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
          Diisi otomatis dari jenis dan tahun.
        </p>
      </div>
      <div>
        <LabelWajib htmlFor="berkas">Berkas PDF</LabelWajib>
        <input
          id="berkas"
          name="berkas"
          type="file"
          accept="application/pdf,.pdf"
          required={wajibBerkas}
          onChange={gantiBerkas}
          className="block w-full text-sm text-foreground file:mr-3 file:h-8 file:border file:border-border file:bg-background file:px-3 file:text-sm file:text-foreground hover:file:bg-muted"
        />
        <p className="mt-1 text-xs text-muted-foreground">
          PDF. Maksimal 8 MB. Disimpan di uploads/dokumen dan ditampilkan di
          halaman {JENIS_DOKUMEN.find((item) => item.nilai === jenis)?.judulPublik}.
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
              lihat PDF
            </a>
            . Unggah ulang untuk mengganti.
          </p>
        ) : null}
        {namaBerkas ? (
          <p className="mt-2 text-sm text-foreground">Berkas baru: {namaBerkas}</p>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <TombolKirim label={labelKirim} />
        <a href="/admin/dokumen" className={tombolKelas}>
          Batal
        </a>
        <p className="w-full text-xs text-muted-foreground sm:ml-auto sm:w-auto">
          <span className="text-destructive">*</span> wajib diisi
        </p>
      </div>
    </FormDenganToast>
  )
}
