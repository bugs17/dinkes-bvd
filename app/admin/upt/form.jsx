"use client"

import { useEffect, useRef, useState } from "react"
import { Trash2 } from "lucide-react"
import { FormDenganToast, useFormPending } from "@/components/toast/form-dengan-toast"
import { toastError } from "@/components/toast/aksi"
import {
  areaKelas,
  daftarFotoProfil,
  gabungBaris,
  gabungParagraf,
  inputKelas,
  labelKelas,
  tombolKelas,
  tombolUtamaKelas,
} from "@/lib/admin"
import { daftarTeksJson, JENIS_PUSKESMAS } from "@/lib/puskesmas-meta"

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
      {pending ? "Menyimpan…" : "Simpan puskesmas"}
    </button>
  )
}

function isiInputBerkas(input, berkas) {
  if (!input) return
  const data = new DataTransfer()
  berkas.forEach((item) => data.items.add(item))
  input.files = data.files
}

export function UptForm({ action, awal, distrik, daftarDistrik = [] }) {
  const inputRef = useRef(null)
  const [lama, setLama] = useState(() => daftarFotoProfil(awal?.foto))
  const [baru, setBaru] = useState([])
  const baruRef = useRef(baru)
  baruRef.current = baru
  const distrikTerkunci = Boolean(awal || distrik)

  useEffect(() => {
    return () => {
      baruRef.current.forEach((item) => URL.revokeObjectURL(item.url))
    }
  }, [])

  const total = lama.length + baru.length
  const tautanPublik =
    awal && distrik
      ? `/upt-dinas/${distrik.slug}/${awal.slug}`
      : null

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
    const data = new FormData(form)
    if (!String(data.get("distrikId") || "").trim()) {
      event.preventDefault()
      toastError("Distrik wajib dipilih.")
      return
    }
    if (!String(data.get("nama") || "").trim()) {
      event.preventDefault()
      toastError("Nama puskesmas wajib diisi.")
      return
    }
    if (!String(data.get("jenis") || "").trim()) {
      event.preventDefault()
      toastError("Jenis puskesmas wajib dipilih.")
      return
    }
    if (!String(data.get("alamat") || "").trim()) {
      event.preventDefault()
      toastError("Alamat wajib diisi.")
      return
    }
    if (!String(data.get("telepon") || "").trim()) {
      event.preventDefault()
      toastError("Telepon wajib diisi.")
      return
    }
    if (!String(data.get("jam") || "").trim()) {
      event.preventDefault()
      toastError("Jam layanan wajib diisi.")
      return
    }
    if (!String(data.get("tentang") || "").trim()) {
      event.preventDefault()
      toastError("Bagian tentang wajib diisi.")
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
        <LabelWajib htmlFor="distrikId">Distrik</LabelWajib>
        {distrikTerkunci ? (
          <>
            <input type="hidden" name="distrikId" value={distrik?.id ?? awal?.distrikId ?? ""} />
            <p className={`${inputKelas} flex items-center bg-muted text-muted-foreground`}>
              Distrik {distrik?.nama ?? "—"}
            </p>
          </>
        ) : (
          <select
            id="distrikId"
            name="distrikId"
            required
            defaultValue={distrik?.id ?? ""}
            className={inputKelas}
          >
            <option value="">Pilih distrik</option>
            {daftarDistrik.map((item) => (
              <option key={item.id} value={item.id}>
                Distrik {item.nama}
              </option>
            ))}
          </select>
        )}
      </div>
      <div>
        <LabelWajib htmlFor="nama">Nama</LabelWajib>
        <input
          id="nama"
          name="nama"
          required
          defaultValue={awal?.nama ?? ""}
          placeholder="Puskesmas Tanah Merah"
          className={inputKelas}
        />
      </div>
      <div>
        <LabelWajib htmlFor="jenis">Jenis</LabelWajib>
        <select
          id="jenis"
          name="jenis"
          required
          defaultValue={awal?.jenis || JENIS_PUSKESMAS[1]}
          className={inputKelas}
        >
          {JENIS_PUSKESMAS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <p className="mt-1 text-xs text-muted-foreground">
          Tampil di bawah nama pada halaman publik.
        </p>
      </div>
      <div>
        <label htmlFor="foto" className={labelKelas}>
          Foto puskesmas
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
        <LabelWajib htmlFor="tentang">Tentang</LabelWajib>
        <textarea
          id="tentang"
          name="tentang"
          required
          defaultValue={gabungParagraf(daftarTeksJson(awal?.tentang))}
          className={`${areaKelas} min-h-40`}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Pisahkan paragraf dengan baris kosong.
        </p>
      </div>
      <div>
        <label htmlFor="layanan" className={labelKelas}>
          Layanan
        </label>
        <textarea
          id="layanan"
          name="layanan"
          defaultValue={gabungBaris(daftarTeksJson(awal?.layanan))}
          className={`${areaKelas} min-h-32`}
          placeholder={"Pengobatan umum\nKIA dan KB\nImunisasi"}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Satu layanan per baris. Tampil sebagai tag di halaman publik.
        </p>
      </div>
      <div>
        <LabelWajib htmlFor="alamat">Alamat</LabelWajib>
        <textarea
          id="alamat"
          name="alamat"
          required
          defaultValue={awal?.alamat ?? ""}
          className={areaKelas}
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <LabelWajib htmlFor="telepon">Telepon</LabelWajib>
          <input
            id="telepon"
            name="telepon"
            required
            defaultValue={awal?.telepon ?? ""}
            className={inputKelas}
          />
        </div>
        <div>
          <label htmlFor="kepala" className={labelKelas}>
            Kepala
          </label>
          <input
            id="kepala"
            name="kepala"
            defaultValue={awal?.kepala ?? ""}
            className={inputKelas}
          />
        </div>
      </div>
      <div>
        <LabelWajib htmlFor="jam">Jam layanan</LabelWajib>
        <input
          id="jam"
          name="jam"
          required
          defaultValue={awal?.jam ?? ""}
          placeholder="Senin–Jumat 08.00–14.00"
          className={inputKelas}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <TombolKirim />
        {tautanPublik ? (
          <a href={tautanPublik} className={tombolKelas} target="_blank" rel="noreferrer">
            Lihat halaman
          </a>
        ) : (
          <a href="/admin/upt" className={tombolKelas}>
            Batal
          </a>
        )}
        <p className="w-full text-xs text-muted-foreground sm:ml-auto sm:w-auto">
          <span className="text-destructive">*</span> wajib diisi
        </p>
      </div>
    </FormDenganToast>
  )
}
