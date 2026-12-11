"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { tangkapAksi } from "@/lib/aksi-hasil"
import { daftarFotoProfil, parseBaris, parseParagraf } from "@/lib/admin"
import { prisma } from "@/lib/prisma"
import { hapusFotoProfil, simpanBanyakFotoProfil } from "@/lib/unggah-profil"

function revalidateProfil() {
  revalidatePath("/admin/profil-dinas")
  revalidatePath("/profil/profil-dinas")
}

async function bacaForm(formData, { fotoLama = [] } = {}) {
  const judul = String(formData.get("judul") || "").trim()
  const ringkasan = String(formData.get("ringkasan") || "").trim()
  const fotoKeterangan = String(formData.get("fotoKeterangan") || "").trim()
  const visi = String(formData.get("visi") || "").trim()
  const tugas = String(formData.get("tugas") || "").trim()
  const tentang = parseParagraf(formData.get("tentang"))
  const misi = parseBaris(formData.get("misi"))
  const fungsi = parseBaris(formData.get("fungsi"))
  const tetap = formData
    .getAll("fotoLama")
    .map((nilai) => String(nilai || "").trim())
    .filter(Boolean)
  const unggahan = await simpanBanyakFotoProfil(formData.getAll("foto"))
  const foto = [...tetap, ...unggahan]

  if (!judul || !ringkasan || !visi || !tugas) {
    throw new Error("Lengkapi judul, ringkasan, visi, dan tugas pokok.")
  }
  if (tentang.length === 0) {
    throw new Error("Isi bagian tentang dinas.")
  }
  if (misi.length === 0) {
    throw new Error("Isi sekurang-kurangnya satu misi.")
  }
  if (fungsi.length === 0) {
    throw new Error("Isi sekurang-kurangnya satu fungsi dinas.")
  }

  return {
    judul,
    ringkasan,
    foto: foto.length > 0 ? JSON.stringify(foto) : null,
    fotoKeterangan: fotoKeterangan || null,
    tentang,
    visi,
    misi,
    tugas,
    fungsi,
    daftarFoto: foto,
    fotoLama,
  }
}

export async function simpanProfilDinas(formData) {
  try {
    const lama = await prisma.profilDinas.findUnique({ where: { id: "dinas" } })
    const fotoLama = daftarFotoProfil(lama?.foto)
    const { daftarFoto, fotoLama: _fotoLama, ...data } = await bacaForm(formData, {
      fotoLama,
    })

    await prisma.profilDinas.upsert({
      where: { id: "dinas" },
      create: { id: "dinas", ...data },
      update: data,
    })

    const tetap = new Set(daftarFoto)
    await Promise.all(
      fotoLama
        .filter((url) => !tetap.has(url))
        .map((url) => hapusFotoProfil(url))
    )
    revalidateProfil()
  } catch (error) {
    return tangkapAksi(error)
  }
  redirect("/admin/profil-dinas?pesan=tersimpan")
}
