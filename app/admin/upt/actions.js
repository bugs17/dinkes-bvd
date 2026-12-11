"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { tangkapAksi } from "@/lib/aksi-hasil"
import { daftarFotoProfil, parseBaris, parseParagraf, slugify } from "@/lib/admin"
import { prisma } from "@/lib/prisma"
import { JENIS_PUSKESMAS } from "@/lib/puskesmas-meta"
import {
  hapusFotoPuskesmas,
  simpanBanyakFotoPuskesmas,
} from "@/lib/unggah-puskesmas"

function revalidateUpt(distrikSlug, slug) {
  revalidatePath("/admin/upt")
  revalidatePath("/admin")
  if (distrikSlug && slug) {
    revalidatePath(`/upt-dinas/${distrikSlug}/${slug}`)
  }
}

async function slugUnik(distrikId, dasar, kecualiId) {
  const akar = dasar || "puskesmas"
  let slug = akar
  let nomor = 2
  while (true) {
    const ada = await prisma.puskesmas.findFirst({
      where: { distrikId, slug },
    })
    if (!ada || ada.id === kecualiId) return slug
    slug = `${akar}-${nomor}`
    nomor += 1
  }
}

async function bacaForm(formData) {
  const distrikId = String(formData.get("distrikId") || "").trim()
  const nama = String(formData.get("nama") || "").trim()
  const jenis = String(formData.get("jenis") || "").trim()
  const alamat = String(formData.get("alamat") || "").trim()
  const telepon = String(formData.get("telepon") || "").trim()
  const jam = String(formData.get("jam") || "").trim()
  const kepala = String(formData.get("kepala") || "").trim()
  const tentang = parseParagraf(formData.get("tentang"))
  const layanan = parseBaris(formData.get("layanan"))
  const tetap = formData
    .getAll("fotoLama")
    .map((nilai) => String(nilai || "").trim())
    .filter(Boolean)
  const unggahan = await simpanBanyakFotoPuskesmas(formData.getAll("foto"))
  const foto = [...tetap, ...unggahan]

  if (!distrikId) throw new Error("Distrik wajib dipilih.")
  if (!nama) throw new Error("Nama puskesmas wajib diisi.")
  if (!JENIS_PUSKESMAS.includes(jenis)) {
    throw new Error("Jenis puskesmas tidak valid.")
  }
  if (!alamat) throw new Error("Alamat wajib diisi.")
  if (!telepon) throw new Error("Telepon wajib diisi.")
  if (!jam) throw new Error("Jam layanan wajib diisi.")
  if (tentang.length === 0) throw new Error("Isi bagian tentang puskesmas.")

  const distrik = await prisma.distrik.findUnique({ where: { id: distrikId } })
  if (!distrik) throw new Error("Distrik tidak ditemukan.")

  return {
    distrik,
    data: {
      distrikId,
      nama,
      jenis,
      alamat,
      telepon,
      jam,
      kepala,
      foto,
      layanan,
      tentang,
    },
    daftarFoto: foto,
  }
}

export async function buatPuskesmas(formData) {
  try {
    const { distrik, data } = await bacaForm(formData)
    const slug = await slugUnik(distrik.id, slugify(data.nama))
    await prisma.puskesmas.create({
      data: { ...data, slug },
    })
    revalidateUpt(distrik.slug, slug)
  } catch (error) {
    return tangkapAksi(error)
  }
  redirect("/admin/upt?pesan=tersimpan")
}

export async function ubahPuskesmas(id, formData) {
  let distrikSlug = ""
  let slug = ""
  try {
    const lama = await prisma.puskesmas.findUnique({
      where: { id },
      include: { distrik: true },
    })
    if (!lama) throw new Error("Puskesmas tidak ditemukan.")

    const fotoLama = daftarFotoProfil(lama.foto)
    const { distrik, data, daftarFoto } = await bacaForm(formData)
    if (distrik.id !== lama.distrikId) {
      throw new Error("Distrik puskesmas tidak dapat diubah.")
    }

    await prisma.puskesmas.update({
      where: { id },
      data: {
        nama: data.nama,
        jenis: data.jenis,
        alamat: data.alamat,
        telepon: data.telepon,
        jam: data.jam,
        kepala: data.kepala,
        foto: data.foto,
        layanan: data.layanan,
        tentang: data.tentang,
      },
    })

    const tetap = new Set(daftarFoto)
    await Promise.all(
      fotoLama
        .filter((url) => !tetap.has(url))
        .map((url) => hapusFotoPuskesmas(url))
    )

    distrikSlug = lama.distrik.slug
    slug = lama.slug
    revalidateUpt(distrikSlug, slug)
  } catch (error) {
    return tangkapAksi(error)
  }
  redirect("/admin/upt?pesan=tersimpan")
}

export async function hapusPuskesmas(formData) {
  try {
    const id = String(formData.get("id") || "").trim()
    if (!id) return { error: "Data tidak ditemukan." }
    const lama = await prisma.puskesmas.findUnique({
      where: { id },
      include: { distrik: true },
    })
    if (!lama) return { error: "Puskesmas tidak ditemukan." }

    await prisma.puskesmas.delete({ where: { id } })
    await Promise.all(daftarFotoProfil(lama.foto).map((url) => hapusFotoPuskesmas(url)))
    revalidateUpt(lama.distrik.slug, lama.slug)
    return { sukses: true }
  } catch (error) {
    return tangkapAksi(error)
  }
}
