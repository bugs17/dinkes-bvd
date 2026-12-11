"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { tangkapAksi } from "@/lib/aksi-hasil"
import { statusBerita } from "@/lib/admin"
import { JENIS_GAMBAR, JENIS_TEKS } from "@/lib/pengumuman"
import { prisma } from "@/lib/prisma"
import {
  hapusGambarPengumuman,
  simpanGambarPengumuman,
} from "@/lib/unggah-pengumuman"

function revalidatePengumuman() {
  revalidatePath("/admin/pengumuman")
  revalidatePath("/")
}

function jenisPengumuman(nilai) {
  return nilai === JENIS_GAMBAR ? JENIS_GAMBAR : JENIS_TEKS
}

async function bacaForm(formData, { wajibGambar, gambarLama } = {}) {
  const jenis = jenisPengumuman(formData.get("jenis"))
  const judul = String(formData.get("judul") || "").trim()
  const isi = String(formData.get("isi") || "").trim()
  const tanggal = String(formData.get("tanggal") || "").trim()
  const status = statusBerita(formData.get("status"))
  const urutan = Number.parseInt(String(formData.get("urutan") || "0"), 10)
  const unggahan = await simpanGambarPengumuman(formData.get("gambar"))
  const gambar = unggahan || gambarLama || ""

  if (!judul || !tanggal) {
    throw new Error("Lengkapi judul dan tanggal.")
  }
  if (jenis === JENIS_TEKS && !isi) {
    throw new Error("Isi pengumuman teks wajib diisi.")
  }
  if (jenis === JENIS_GAMBAR && wajibGambar && !gambar) {
    throw new Error("Unggah gambar pengumuman.")
  }

  return {
    jenis,
    judul,
    isi,
    gambar: jenis === JENIS_GAMBAR ? gambar : null,
    urutan: Number.isFinite(urutan) ? urutan : 0,
    status,
    tanggal: new Date(`${tanggal}T00:00:00.000Z`),
    gambarBaru: unggahan,
  }
}

export async function buatPengumuman(formData) {
  try {
    const { gambarBaru, ...data } = await bacaForm(formData, { wajibGambar: true })
    await prisma.pengumuman.create({ data })
    revalidatePengumuman()
  } catch (error) {
    return tangkapAksi(error)
  }
  redirect("/admin/pengumuman?pesan=tersimpan")
}

export async function ubahPengumuman(id, formData) {
  try {
    const lama = await prisma.pengumuman.findUnique({ where: { id } })
    if (!lama) throw new Error("Pengumuman tidak ditemukan.")

    const { gambarBaru, ...data } = await bacaForm(formData, {
      wajibGambar: lama.jenis === JENIS_GAMBAR ? false : true,
      gambarLama: lama.gambar,
    })

    if (data.jenis === JENIS_TEKS && lama.gambar) {
      await hapusGambarPengumuman(lama.gambar)
      data.gambar = null
    }

    await prisma.pengumuman.update({ where: { id }, data })
    if (gambarBaru && lama.gambar && lama.gambar !== gambarBaru) {
      await hapusGambarPengumuman(lama.gambar)
    }
    revalidatePengumuman()
  } catch (error) {
    return tangkapAksi(error)
  }
  redirect("/admin/pengumuman?pesan=tersimpan")
}

export async function hapusPengumuman(formData) {
  try {
    const id = String(formData.get("id") || "")
    if (!id) return { error: "Data tidak ditemukan." }
    const lama = await prisma.pengumuman.findUnique({ where: { id } })
    await prisma.pengumuman.delete({ where: { id } })
    if (lama?.gambar) await hapusGambarPengumuman(lama.gambar)
    revalidatePengumuman()
    return { sukses: true }
  } catch (error) {
    return tangkapAksi(error)
  }
}
