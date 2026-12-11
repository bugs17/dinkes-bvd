"use client"

import { useEffect, useRef, useState } from "react"
import { EditorNaskah } from "@/components/admin/editor-naskah"
import { FormDenganToast, useFormPending } from "@/components/toast/form-dengan-toast"
import { toastError } from "@/components/toast/aksi"
import {
  areaKelas,
  inputKelas,
  isiKeHtml,
  isiKosong,
  keInputTanggal,
  labelKelas,
  slugify,
  STATUS_DRAF,
  STATUS_TERBIT,
  statusBerita,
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

function TombolKirim({ onPilihStatus }) {
  const pending = useFormPending()
  return (
    <>
      <button
        type="submit"
        data-status={STATUS_DRAF}
        disabled={pending}
        onClick={() => onPilihStatus(STATUS_DRAF)}
        className={`${tombolKelas} disabled:pointer-events-none disabled:opacity-50`}
      >
        {pending ? "Menyimpan…" : "Simpan draf"}
      </button>
      <button
        type="submit"
        data-status={STATUS_TERBIT}
        disabled={pending}
        onClick={() => onPilihStatus(STATUS_TERBIT)}
        className={`${tombolUtamaKelas} disabled:pointer-events-none disabled:opacity-50`}
      >
        {pending ? "Menyimpan…" : "Terbitkan"}
      </button>
    </>
  )
}

export function BeritaForm({ action, awal }) {
  const [judul, setJudul] = useState(awal?.judul ?? "")
  const [isi, setIsi] = useState(isiKeHtml(awal?.isi))
  const [pratinjau, setPratinjau] = useState(awal?.gambar ?? "")
  const statusRef = useRef(null)
  const slug = slugify(judul)
  const wajibGambar = !awal?.gambar
  const statusAwal = statusBerita(awal?.status)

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

  const isiStatus = (nilai) => {
    if (statusRef.current) statusRef.current.value = nilai
  }

  const cekKirim = (event) => {
    const form = event.currentTarget
    const tombol = event.nativeEvent.submitter
    const status = tombol?.getAttribute("data-status")
    if (status) isiStatus(status)

    if (!judul.trim()) {
      event.preventDefault()
      toastError("Judul berita wajib diisi.")
      return
    }
    if (!String(form.tanggal?.value || "").trim()) {
      event.preventDefault()
      toastError("Tanggal berita wajib diisi.")
      return
    }
    if (wajibGambar && !form.gambar?.files?.length) {
      event.preventDefault()
      toastError("Gambar berita wajib diunggah.")
      return
    }
    if (!String(form.ringkasan?.value || "").trim()) {
      event.preventDefault()
      toastError("Ringkasan berita wajib diisi.")
      return
    }
    if (isiKosong(isi)) {
      event.preventDefault()
      toastError("Isi berita wajib diisi.")
    }
  }

  return (
    <FormDenganToast
      action={action}
      encType="multipart/form-data"
      onSubmit={cekKirim}
      className="flex w-full flex-1 flex-col border border-border bg-background"
    >
      <input type="hidden" name="isi" value={isi} />
      <input
        ref={statusRef}
        type="hidden"
        name="status"
        defaultValue={statusAwal}
      />

      <div className="grid grid-cols-1 gap-4 border-b border-border p-5 lg:grid-cols-2">
        <div className="lg:col-span-2">
          <LabelWajib htmlFor="judul">Judul</LabelWajib>
          <input
            id="judul"
            name="judul"
            required
            value={judul}
            onChange={(event) => setJudul(event.target.value)}
            className={inputKelas}
          />
        </div>
        <div>
          <p className={labelKelas}>Slug URL</p>
          <p className={`${inputKelas} flex items-center bg-muted text-muted-foreground`}>
            {slug || "otomatis dari judul"}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {slug ? `/berita/${slug}` : "Diisi otomatis setelah judul ditulis."}
          </p>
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
        <div className="lg:col-span-2">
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
            JPEG, PNG, WEBP, atau GIF. Maksimal 5 MB. Disimpan di folder
            uploads/berita.
          </p>
          {pratinjau && (
            <img
              src={pratinjau}
              alt="Pratinjau gambar berita"
              className="mt-3 max-h-56 w-full object-cover bg-muted"
            />
          )}
        </div>
        <div className="lg:col-span-2">
          <LabelWajib htmlFor="ringkasan">Ringkasan</LabelWajib>
          <textarea
            id="ringkasan"
            name="ringkasan"
            required
            defaultValue={awal?.ringkasan ?? ""}
            className={areaKelas}
          />
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col p-5">
        <p className={labelKelas}>
          Isi berita
          <span className="ml-0.5 text-destructive" aria-hidden="true">
            *
          </span>
        </p>
        <EditorNaskah nilai={isi} onChange={setIsi} />
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-border p-5">
        <TombolKirim onPilihStatus={isiStatus} />
        <a href="/admin/berita" className={tombolKelas}>
          Batal
        </a>
        <p className="w-full text-xs text-muted-foreground sm:ml-auto sm:w-auto">
          <span className="text-destructive">*</span> wajib diisi
          {awal ? ` · saat ini ${statusAwal === STATUS_TERBIT ? "terbit" : "draf"}` : ""}
        </p>
      </div>
    </FormDenganToast>
  )
}
