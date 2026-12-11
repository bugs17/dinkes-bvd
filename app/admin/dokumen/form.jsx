"use client"

import { useState } from "react"
import { FormDenganToast, useFormPending } from "@/components/toast/form-dengan-toast"
import { toastError } from "@/components/toast/aksi"
import {
  inputKelas,
  labelKelas,
  tombolKelas,
  tombolUtamaKelas,
} from "@/lib/admin"
import { JENIS_DOKUMEN, urutanDariLabel } from "@/lib/dokumen-jenis"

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

export function DokumenForm({ action, awal, labelKirim }) {
  const [jenis, setJenis] = useState(awal?.jenis ?? "lakip")
  const [label, setLabel] = useState(awal?.label ?? "")
  const [namaBerkas, setNamaBerkas] = useState("")
  const wajibBerkas = !awal?.berkas
  const urutanAwal = awal?.urutan ?? urutanDariLabel(label)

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
    if (!String(form.label?.value || "").trim()) {
      event.preventDefault()
      toastError("Label tahun atau periode wajib diisi.")
      return
    }
    if (!String(form.judul?.value || "").trim()) {
      event.preventDefault()
      toastError("Judul wajib diisi.")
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
          <LabelWajib htmlFor="label">Tahun / periode</LabelWajib>
          <input
            id="label"
            name="label"
            required
            value={label}
            onChange={(event) => setLabel(event.target.value)}
            placeholder={jenis === "renstra" ? "2026–2030" : "2025"}
            className={inputKelas}
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Tampil di daftar tahun atau periode halaman publik.
          </p>
        </div>
      </div>
      <div>
        <LabelWajib htmlFor="judul">Judul</LabelWajib>
        <input
          id="judul"
          name="judul"
          required
          defaultValue={awal?.judul ?? ""}
          placeholder={
            jenis === "renstra" ? "RENSTRA 2026–2030" : `${jenis === "spm" ? "Laporan SPM" : jenis.toUpperCase()} Tahun 2025`
          }
          className={inputKelas}
        />
      </div>
      <div>
        <LabelWajib htmlFor="urutan">Urutan</LabelWajib>
        <input
          id="urutan"
          name="urutan"
          type="number"
          defaultValue={urutanAwal || ""}
          className={inputKelas}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Angka lebih besar tampil lebih dulu. Biasanya diisi tahun, misalnya 2025.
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
