"use client"

import { useEffect, useRef, useState } from "react"
import { Trash2 } from "lucide-react"
import { FormDenganToast, useFormPending } from "@/components/toast/form-dengan-toast"
import { toastError } from "@/components/toast/aksi"
import {
  areaKelas,
  gabungBaris,
  gabungParagraf,
  inputKelas,
  labelKelas,
  tombolKelas,
  tombolUtamaKelas,
  daftarFotoProfil,
} from "@/lib/admin"

const MAKS_FOTO = 8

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
      {pending ? "Menyimpan…" : "Simpan profil"}
    </button>
  )
}

function isiInputBerkas(input, berkas) {
  if (!input) return
  const data = new DataTransfer()
  berkas.forEach((item) => data.items.add(item))
  input.files = data.files
}

export function ProfilDinasForm({ action, awal }) {
  const inputRef = useRef(null)
  const [lama, setLama] = useState(() => daftarFotoProfil(awal?.foto))
  const [baru, setBaru] = useState([])
  const baruRef = useRef(baru)
  baruRef.current = baru

  useEffect(() => {
    return () => {
      baruRef.current.forEach((item) => URL.revokeObjectURL(item.url))
    }
  }, [])

  const total = lama.length + baru.length

  const gantiFoto = (event) => {
    const tambahan = Array.from(event.target.files || []).filter(
      (berkas) => berkas && berkas.size > 0
    )
    if (tambahan.length === 0) return
    if (lama.length + baru.length + tambahan.length > MAKS_FOTO) {
      toastError(`Maksimal ${MAKS_FOTO} foto.`)
      isiInputBerkas(
        inputRef.current,
        baru.map((item) => item.berkas)
      )
      return
    }
    const berikutnya = [
      ...baru,
      ...tambahan.map((berkas) => ({
        berkas,
        url: URL.createObjectURL(berkas),
      })),
    ]
    setBaru(berikutnya)
    isiInputBerkas(
      inputRef.current,
      berikutnya.map((item) => item.berkas)
    )
  }

  const hapusLama = (url) => {
    setLama((daftar) => daftar.filter((item) => item !== url))
  }

  const hapusBaru = (url) => {
    setBaru((daftar) => {
      const berikutnya = daftar.filter((item) => item.url !== url)
      const buang = daftar.find((item) => item.url === url)
      if (buang) URL.revokeObjectURL(buang.url)
      isiInputBerkas(
        inputRef.current,
        berikutnya.map((item) => item.berkas)
      )
      return berikutnya
    })
  }

  const cekKirim = (event) => {
    const form = event.currentTarget
    if (!String(form.judul?.value || "").trim()) {
      event.preventDefault()
      toastError("Judul wajib diisi.")
      return
    }
    if (!String(form.ringkasan?.value || "").trim()) {
      event.preventDefault()
      toastError("Ringkasan wajib diisi.")
      return
    }
    if (!String(form.tentang?.value || "").trim()) {
      event.preventDefault()
      toastError("Bagian tentang dinas wajib diisi.")
      return
    }
    if (!String(form.visi?.value || "").trim()) {
      event.preventDefault()
      toastError("Visi wajib diisi.")
      return
    }
    if (!String(form.misi?.value || "").trim()) {
      event.preventDefault()
      toastError("Misi wajib diisi.")
      return
    }
    if (!String(form.tugas?.value || "").trim()) {
      event.preventDefault()
      toastError("Tugas pokok wajib diisi.")
      return
    }
    if (!String(form.fungsi?.value || "").trim()) {
      event.preventDefault()
      toastError("Fungsi dinas wajib diisi.")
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
          defaultValue={awal?.judul ?? "Profil Dinas"}
          className={inputKelas}
        />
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
        <p className="mt-1 text-xs text-muted-foreground">
          Tampil di bawah judul pada halaman profil.
        </p>
      </div>
      <div>
        <label htmlFor="foto" className={labelKelas}>
          Foto kantor dinas
        </label>
        {lama.map((url) => (
          <input key={url} type="hidden" name="fotoLama" value={url} />
        ))}
        <input
          ref={inputRef}
          id="foto"
          name="foto"
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={gantiFoto}
          className="block w-full text-sm text-foreground file:mr-3 file:h-8 file:border file:border-border file:bg-background file:px-3 file:text-sm file:text-foreground hover:file:bg-muted"
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Bisa lebih dari satu. JPEG, PNG, WEBP, atau GIF. Maksimal 5 MB per
          foto, {MAKS_FOTO} foto. Jika lebih dari satu, halaman publik menampilkan
          slider.
        </p>
        {total > 0 ? (
          <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {lama.map((url, index) => (
              <li key={url} className="relative border border-border bg-muted">
                <img
                  src={url}
                  alt={`Foto ${index + 1}`}
                  className="aspect-[16/10] w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => hapusLama(url)}
                  aria-label={`Hapus foto ${index + 1}`}
                  className="absolute right-1 top-1 inline-flex size-7 items-center justify-center border border-border bg-background text-destructive hover:bg-muted"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
            {baru.map((item, index) => (
              <li key={item.url} className="relative border border-border bg-muted">
                <img
                  src={item.url}
                  alt={`Foto baru ${index + 1}`}
                  className="aspect-[16/10] w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => hapusBaru(item.url)}
                  aria-label={`Hapus foto baru ${index + 1}`}
                  className="absolute right-1 top-1 inline-flex size-7 items-center justify-center border border-border bg-background text-destructive hover:bg-muted"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <div>
        <label htmlFor="fotoKeterangan" className={labelKelas}>
          Keterangan foto
        </label>
        <input
          id="fotoKeterangan"
          name="fotoKeterangan"
          defaultValue={awal?.fotoKeterangan ?? ""}
          placeholder="Kantor Dinas Kesehatan Kabupaten Boven Digoel"
          className={inputKelas}
        />
      </div>
      <div>
        <LabelWajib htmlFor="tentang">Tentang dinas</LabelWajib>
        <textarea
          id="tentang"
          name="tentang"
          required
          defaultValue={gabungParagraf(awal?.tentang)}
          className={`${areaKelas} min-h-40`}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Pisahkan paragraf dengan baris kosong.
        </p>
      </div>
      <div>
        <LabelWajib htmlFor="visi">Visi</LabelWajib>
        <textarea
          id="visi"
          name="visi"
          required
          defaultValue={awal?.visi ?? ""}
          className={areaKelas}
        />
      </div>
      <div>
        <LabelWajib htmlFor="misi">Misi</LabelWajib>
        <textarea
          id="misi"
          name="misi"
          required
          defaultValue={gabungBaris(awal?.misi)}
          className={`${areaKelas} min-h-36`}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Satu butir misi per baris. Tampil sebagai daftar bernomor.
        </p>
      </div>
      <div>
        <LabelWajib htmlFor="tugas">Tugas pokok</LabelWajib>
        <textarea
          id="tugas"
          name="tugas"
          required
          defaultValue={awal?.tugas ?? ""}
          className={areaKelas}
        />
      </div>
      <div>
        <LabelWajib htmlFor="fungsi">Fungsi</LabelWajib>
        <textarea
          id="fungsi"
          name="fungsi"
          required
          defaultValue={gabungBaris(awal?.fungsi)}
          className={`${areaKelas} min-h-36`}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Satu butir fungsi per baris. Tampil sebagai daftar di bawah tugas pokok.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <TombolKirim />
        <a href="/profil/profil-dinas" className={tombolKelas} target="_blank" rel="noreferrer">
          Lihat halaman
        </a>
        <p className="w-full text-xs text-muted-foreground sm:ml-auto sm:w-auto">
          <span className="text-destructive">*</span> wajib diisi
        </p>
      </div>
    </FormDenganToast>
  )
}
