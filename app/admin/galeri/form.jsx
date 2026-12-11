"use client"

import { useEffect, useRef, useState } from "react"
import { FormDenganToast, useFormPending } from "@/components/toast/form-dengan-toast"
import { toastError } from "@/components/toast/aksi"
import {
  inputKelas,
  keInputTanggal,
  labelKelas,
  tombolKelas,
  tombolUtamaKelas,
} from "@/lib/admin"
import { buatThumbnailGaleri } from "@/lib/thumbnail-galeri"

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

function TombolKirim({ label, disabled }) {
  const pending = useFormPending()
  const sibuk = pending || disabled
  return (
    <button
      type="submit"
      disabled={sibuk}
      className={`${tombolUtamaKelas} disabled:pointer-events-none disabled:opacity-50`}
    >
      {pending ? "Menyimpan…" : disabled ? "Menyiapkan thumbnail…" : label}
    </button>
  )
}

function isiInputBerkas(input, berkas) {
  if (!input) return
  const data = new DataTransfer()
  if (berkas) data.items.add(berkas)
  input.files = data.files
}

export function GaleriForm({ action, awal, labelKirim }) {
  const [jenis, setJenis] = useState(awal?.jenis === "video" ? "video" : "foto")
  const [namaBerkas, setNamaBerkas] = useState("")
  const [pratinjau, setPratinjau] = useState(awal?.thumbnail || awal?.src || "")
  const [statusThumb, setStatusThumb] = useState(awal?.thumbnail || awal?.src ? "siap" : "")
  const thumbRef = useRef(null)
  const wajibBerkas = !awal?.src || (awal?.jenis && awal.jenis !== jenis)

  useEffect(() => {
    return () => {
      if (pratinjau.startsWith("blob:")) URL.revokeObjectURL(pratinjau)
    }
  }, [pratinjau])

  const gantiJenis = (nilai) => {
    setJenis(nilai)
    setNamaBerkas("")
    setStatusThumb(awal?.jenis === nilai && (awal?.thumbnail || awal?.src) ? "siap" : "")
    if (pratinjau.startsWith("blob:")) URL.revokeObjectURL(pratinjau)
    setPratinjau(awal?.jenis === nilai ? awal?.thumbnail || awal?.src || "" : "")
    isiInputBerkas(thumbRef.current, null)
  }

  const gantiBerkas = async (event) => {
    const berkas = event.target.files?.[0]
    setNamaBerkas(berkas?.name ?? "")
    if (pratinjau.startsWith("blob:")) URL.revokeObjectURL(pratinjau)
    isiInputBerkas(thumbRef.current, null)

    if (!berkas) {
      setPratinjau(
        awal?.jenis === jenis ? awal?.thumbnail || awal?.src || "" : ""
      )
      setStatusThumb(
        awal?.jenis === jenis && (awal?.thumbnail || awal?.src) ? "siap" : ""
      )
      return
    }

    setStatusThumb("membuat")
    setPratinjau("")
    try {
      const thumbnail = await buatThumbnailGaleri(berkas, jenis)
      isiInputBerkas(thumbRef.current, thumbnail)
      setPratinjau(URL.createObjectURL(thumbnail))
      setStatusThumb("siap")
    } catch (error) {
      setStatusThumb("gagal")
      toastError(error?.message || "Gagal membuat thumbnail.")
    }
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
    if (wajibBerkas && !form.berkas?.files?.length) {
      event.preventDefault()
      toastError(jenis === "video" ? "Video wajib diunggah." : "Foto wajib diunggah.")
      return
    }
    if (form.berkas?.files?.length && statusThumb !== "siap") {
      event.preventDefault()
      toastError(
        statusThumb === "membuat"
          ? "Tunggu thumbnail selesai dibuat."
          : "Thumbnail gagal dibuat. Pilih berkas lagi."
      )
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
          <LabelWajib htmlFor="jenis">Jenis</LabelWajib>
          <select
            id="jenis"
            name="jenis"
            value={jenis}
            onChange={(event) => gantiJenis(event.target.value)}
            className={inputKelas}
          >
            <option value="foto">Foto</option>
            <option value="video">Video</option>
          </select>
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
        <LabelWajib htmlFor="berkas">
          {jenis === "video" ? "Video" : "Foto"}
        </LabelWajib>
        <input
          id="berkas"
          name="berkas"
          type="file"
          required={wajibBerkas}
          accept={
            jenis === "video"
              ? "video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov,.m4v"
              : "image/jpeg,image/png,image/webp,image/gif"
          }
          onChange={gantiBerkas}
          className="block w-full text-sm text-foreground file:mr-3 file:h-8 file:border file:border-border file:bg-background file:px-3 file:text-sm file:text-foreground hover:file:bg-muted"
        />
        <input
          ref={thumbRef}
          type="file"
          name="thumbnail"
          accept="image/jpeg"
          tabIndex={-1}
          aria-hidden="true"
          className="sr-only"
        />
        <p className="mt-1 text-xs text-muted-foreground">
          {jenis === "video"
            ? "MP4, WEBM, atau MOV. Maksimal 32 MB."
            : "JPEG, PNG, WEBP, atau GIF. Maksimal 5 MB."}{" "}
          Thumbnail dibuat otomatis dan disimpan di uploads/galeri.
        </p>
        {awal?.src && !namaBerkas ? (
          <p className="mt-2 text-sm text-foreground">
            Berkas saat ini tetap dipakai kecuali Anda mengunggah yang baru.
          </p>
        ) : null}
        {namaBerkas ? (
          <p className="mt-2 text-sm text-foreground">Berkas baru: {namaBerkas}</p>
        ) : null}
        {statusThumb === "membuat" ? (
          <p className="mt-2 text-sm text-muted-foreground">Membuat thumbnail…</p>
        ) : null}
        {pratinjau ? (
          <img
            src={pratinjau}
            alt="Pratinjau thumbnail"
            className="mt-3 max-h-64 w-full bg-muted object-cover"
          />
        ) : null}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <TombolKirim label={labelKirim} disabled={statusThumb === "membuat"} />
        <a href="/admin/galeri" className={tombolKelas}>
          Batal
        </a>
        <p className="w-full text-xs text-muted-foreground sm:ml-auto sm:w-auto">
          <span className="text-destructive">*</span> wajib diisi
        </p>
      </div>
    </FormDenganToast>
  )
}
