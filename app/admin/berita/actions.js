"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { tangkapAksi } from "@/lib/aksi-hasil"
import { isiKosong, slugify, STATUS_DRAF, STATUS_TERBIT, statusBerita } from "@/lib/admin"
import { prisma } from "@/lib/prisma"
import { hapusGambarBerita, simpanGambarBerita } from "@/lib/unggah-berita"

function revalidateBerita(slugLama, slugBaru) {
  revalidatePath("/admin/berita")
  revalidatePath("/berita")
  if (slugLama) revalidatePath(`/berita/${slugLama}`)
  if (slugBaru && slugBaru !== slugLama) revalidatePath(`/berita/${slugBaru}`)
}

async function slugUnik(dasar, kecualiId) {
  const akar = dasar || "berita"
  let slug = akar
  let nomor = 2
  while (true) {
    const ada = await prisma.berita.findUnique({ where: { slug } })
    if (!ada || ada.id === kecualiId) return slug
    slug = `${akar}-${nomor}`
    nomor += 1
  }
}

async function bacaForm(formData, { wajibGambar, gambarLama, kecualiId } = {}) {
  const judul = String(formData.get("judul") || "").trim()
  const ringkasan = String(formData.get("ringkasan") || "").trim()
  const tanggal = String(formData.get("tanggal") || "").trim()
  const isi = String(formData.get("isi") || "").trim()
  const status = statusBerita(formData.get("status"))
  const unggahan = await simpanGambarBerita(formData.get("gambar"))
  const gambar = unggahan || gambarLama || ""

  if (!judul || !ringkasan || !tanggal || isiKosong(isi)) {
    throw new Error("Lengkapi judul, tanggal, gambar, ringkasan, dan isi berita.")
  }
  if (wajibGambar && !gambar) {
    throw new Error("Unggah gambar berita.")
  }

  return {
    judul,
    ringkasan,
    gambar,
    tanggal: new Date(`${tanggal}T00:00:00.000Z`),
    isi,
    status,
    slug: await slugUnik(slugify(judul), kecualiId),
    gambarBaru: unggahan,
  }
}

export async function buatBerita(formData) {
  let status = STATUS_DRAF
  try {
    const { gambarBaru, ...data } = await bacaForm(formData, { wajibGambar: true })
    status = data.status
    await prisma.berita.create({ data })
    revalidateBerita(data.slug)
  } catch (error) {
    return tangkapAksi(error)
  }
  redirect(`/admin/berita?pesan=${status === STATUS_TERBIT ? "terbit" : "draf"}`)
}

export async function ubahBerita(id, formData) {
  let status = STATUS_DRAF
  let slugLama = ""
  let slugBaru = ""
  try {
    const lama = await prisma.berita.findUnique({ where: { id } })
    if (!lama) throw new Error("Berita tidak ditemukan.")

    const { gambarBaru, ...data } = await bacaForm(formData, {
      wajibGambar: false,
      gambarLama: lama.gambar,
      kecualiId: id,
    })
    status = data.status
    slugLama = lama.slug
    slugBaru = data.slug

    await prisma.berita.update({ where: { id }, data })
    if (gambarBaru && lama.gambar !== gambarBaru) {
      await hapusGambarBerita(lama.gambar)
    }

    revalidateBerita(slugLama, slugBaru)
  } catch (error) {
    return tangkapAksi(error)
  }
  redirect(`/admin/berita?pesan=${status === STATUS_TERBIT ? "terbit" : "draf"}`)
}

export async function ubahStatusBerita(formData) {
  try {
    const id = String(formData.get("id") || "")
    const status = statusBerita(formData.get("status"))
    if (!id) return { error: "Data tidak ditemukan." }

    const lama = await prisma.berita.findUnique({ where: { id } })
    if (!lama) return { error: "Berita tidak ditemukan." }

    await prisma.berita.update({ where: { id }, data: { status } })
    revalidateBerita(lama.slug)
    return { sukses: true, status }
  } catch (error) {
    return tangkapAksi(error)
  }
}

export async function hapusBerita(formData) {
  try {
    const id = String(formData.get("id") || "")
    if (!id) return { error: "Data tidak ditemukan." }
    const lama = await prisma.berita.findUnique({ where: { id } })
    await prisma.berita.delete({ where: { id } })
    if (lama?.gambar) await hapusGambarBerita(lama.gambar)
    revalidateBerita(lama?.slug)
    return { sukses: true }
  } catch (error) {
    return tangkapAksi(error)
  }
}
