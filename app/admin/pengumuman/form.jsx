"use client"

import { useEffect, useState } from "react"
import { FormDenganToast, useFormPending } from "@/components/toast/form-dengan-toast"
import { toastError } from "@/components/toast/aksi"
import {
  areaKelas,
  inputKelas,
  keInputTanggal,
  labelKelas,
  STATUS_DRAF,
  STATUS_TERBIT,
  tombolKelas,
  tombolUtamaKelas,
} from "@/lib/admin"
import { JENIS_GAMBAR, JENIS_TEKS } from "@/lib/pengumuman"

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
      {pending ? "Menyimpan…" : "Simpan"}
    </button>
  )
}

export function PengumumanForm({ action, awal }) {
  const [jenis, setJenis] = useState(awal?.jenis === JENIS_GAMBAR ? JENIS_GAMBAR : JENIS_TEKS)
  const [pratinjau, setPratinjau] = useState(awal?.gambar ?? "")
  const wajibGambar = jenis === JENIS_GAMBAR && !awal?.gambar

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
    if (!String(form.judul?.value || "").trim()) {
      event.preventDefault()
      toastError("Judul wajib diisi.")
      return
    }
    if (!String(form.tanggal?.value || "").trim()) {
      event.preventDefault()
      toastError("Tanggal wajib diisi.")
      return
    }
    if (jenis === JENIS_TEKS && !String(form.isi?.value || "").trim()) {
      event.preventDefault()
      toastError("Isi pengumuman teks wajib diisi.")
      return
    }
    if (jenis === JENIS_GAMBAR && wajibGambar && !form.gambar?.files?.length) {
      event.preventDefault()
      toastError("Gambar pengumuman wajib diunggah.")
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
            <option value={JENIS_TEKS}>Teks — kolom pengumuman beranda</option>
            <option value={JENIS_GAMBAR}>Gambar — poster / brosur</option>
          </select>
        </div>
        <div>
          <LabelWajib htmlFor="status">Status</LabelWajib>
          <select
            id="status"
            name="status"
            defaultValue={awal?.status === STATUS_DRAF ? STATUS_DRAF : STATUS_TERBIT}
            className={inputKelas}
          >
            <option value={STATUS_TERBIT}>Terbit</option>
            <option value={STATUS_DRAF}>Draf</option>
          </select>
        </div>
      </div>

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

      <div>
        {jenis === JENIS_TEKS ? (
          <LabelWajib htmlFor="isi">Isi</LabelWajib>
        ) : (
          <label htmlFor="isi" className={labelKelas}>
            Keterangan
          </label>
        )}
        <textarea
          id="isi"
          name="isi"
          required={jenis === JENIS_TEKS}
          defaultValue={awal?.isi ?? ""}
          placeholder={
            jenis === JENIS_GAMBAR ? "Opsional. Tampil di bawah judul poster." : ""
          }
          className={areaKelas}
        />
      </div>

      {jenis === JENIS_GAMBAR && (
        <div>
          <LabelWajib htmlFor="gambar">Gambar</LabelWajib>
          <input
            id="gambar"
            name="gambar"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            required={wajibGambar}
            onChange={gantiGambar}
            className="block w-full text-sm text-foreground file:mr-3 file:h-8 file:border file:border-border file:bg-background file:px-3 file:text-sm file:text-foreground hover:file:bg-muted"
          />
          <p className="mt-1 text-xs text-muted-foreground">
            JPEG, PNG, WEBP, atau GIF. Maksimal 5 MB. Disimpan di
            uploads/pengumuman.
          </p>
          {pratinjau && (
            <img
              src={pratinjau}
              alt="Pratinjau pengumuman"
              className="mt-3 max-h-64 w-full object-cover bg-muted"
            />
          )}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
        <div>
          <label htmlFor="urutan" className={labelKelas}>
            Urutan
          </label>
          <input
            id="urutan"
            name="urutan"
            type="number"
            defaultValue={awal?.urutan ?? 0}
            className={inputKelas}
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Angka lebih kecil tampil lebih dulu.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <TombolKirim />
        <a href="/admin/pengumuman" className={tombolKelas}>
          Batal
        </a>
        <p className="w-full text-xs text-muted-foreground sm:ml-auto sm:w-auto">
          <span className="text-destructive">*</span> wajib diisi
        </p>
      </div>
    </FormDenganToast>
  )
}
