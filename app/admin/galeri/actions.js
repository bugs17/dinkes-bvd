"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { tangkapAksi } from "@/lib/aksi-hasil"
import { prisma } from "@/lib/prisma"
import {
  hapusBerkasGaleri,
  hapusMediaGaleri,
  simpanBerkasGaleri,
} from "@/lib/unggah-galeri"

function revalidateGaleri() {
  revalidatePath("/admin/galeri")
  revalidatePath("/publikasi/galeri")
}

function jenisGaleri(nilai) {
  return String(nilai || "") === "video" ? "video" : "foto"
}

async function bacaForm(formData, { wajibBerkas, srcLama, thumbnailLama } = {}) {
  const judul = String(formData.get("judul") || "").trim()
  const jenis = jenisGaleri(formData.get("jenis"))
  const tanggal = String(formData.get("tanggal") || "").trim()
  const srcBaru = await simpanBerkasGaleri(formData.get("berkas"), { jenis })
  const thumbBaru = await simpanBerkasGaleri(formData.get("thumbnail"), {
    thumbnail: true,
    jenis: "foto",
  })
  const src = srcBaru || srcLama || ""
  const thumbnail =
    thumbBaru ||
    (!srcBaru ? thumbnailLama : jenis === "foto" ? srcBaru : null) ||
    null

  if (!judul || !tanggal) {
    throw new Error("Lengkapi judul dan tanggal.")
  }
  if (wajibBerkas && !src) {
    throw new Error(jenis === "video" ? "Unggah video galeri." : "Unggah foto galeri.")
  }
  if (jenis === "video" && !thumbnail) {
    throw new Error("Thumbnail video gagal dibuat. Unggah ulang videonya.")
  }

  return {
    judul,
    jenis,
    src,
    thumbnail: jenis === "foto" ? thumbnail || src : thumbnail,
    tanggal: new Date(`${tanggal}T00:00:00.000Z`),
    srcBaru,
    thumbBaru,
  }
}

export async function buatGaleri(formData) {
  try {
    const { srcBaru, thumbBaru, ...data } = await bacaForm(formData, {
      wajibBerkas: true,
    })
    await prisma.galeri.create({ data })
    revalidateGaleri()
  } catch (error) {
    return tangkapAksi(error)
  }
  redirect("/admin/galeri?pesan=tersimpan")
}

export async function ubahGaleri(id, formData) {
  try {
    const lama = await prisma.galeri.findUnique({ where: { id } })
    if (!lama) throw new Error("Item galeri tidak ditemukan.")

    const { srcBaru, thumbBaru, ...data } = await bacaForm(formData, {
      wajibBerkas: jenisGaleri(formData.get("jenis")) !== lama.jenis,
      srcLama: lama.src,
      thumbnailLama: lama.thumbnail,
    })

    await prisma.galeri.update({ where: { id }, data })

    if (srcBaru && lama.src && lama.src !== srcBaru) {
      await hapusMediaGaleri(lama)
    } else if (
      thumbBaru &&
      lama.thumbnail &&
      lama.thumbnail !== thumbBaru &&
      lama.thumbnail !== lama.src
    ) {
      await hapusBerkasGaleri(lama.thumbnail)
    }
    revalidateGaleri()
  } catch (error) {
    return tangkapAksi(error)
  }
  redirect("/admin/galeri?pesan=tersimpan")
}

export async function hapusGaleri(formData) {
  try {
    const id = String(formData.get("id") || "")
    if (!id) return { error: "Data tidak ditemukan." }
    const lama = await prisma.galeri.findUnique({ where: { id } })
    await prisma.galeri.delete({ where: { id } })
    await hapusMediaGaleri(lama)
    revalidateGaleri()
    return { sukses: true }
  } catch (error) {
    return tangkapAksi(error)
  }
}
