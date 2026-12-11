"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { tangkapAksi } from "@/lib/aksi-hasil"
import { judulPenyakitOtomatis, SUMBER_PENYAKIT_BAWAAN } from "@/lib/penyakit-meta"
import { prisma } from "@/lib/prisma"
import { hapusGambarPenyakit, simpanGambarPenyakit } from "@/lib/unggah-penyakit"

function revalidatePenyakit() {
  revalidatePath("/admin/penyakit")
  revalidatePath("/profil/10-besar-penyakit")
}

function pesanPrisma(error) {
  if (error?.code === "P2002") {
    return { error: "Infografis untuk tahun ini sudah ada." }
  }
  return tangkapAksi(error)
}

async function bacaForm(formData, { wajibGambar, gambarLama, tahunTetap } = {}) {
  const tahun = Number.parseInt(String(tahunTetap ?? formData.get("tahun") ?? ""), 10)
  const sumber = String(formData.get("sumber") || "").trim() || SUMBER_PENYAKIT_BAWAAN
  const unggahan = await simpanGambarPenyakit(formData.get("gambar"))
  const gambar = unggahan || gambarLama || ""
  const tahunIni = new Date().getFullYear() + 1

  if (!Number.isFinite(tahun) || tahun < 1990 || tahun > tahunIni) {
    throw new Error("Pilih tahun infografis.")
  }
  if (wajibGambar && !gambar) {
    throw new Error("Unggah gambar infografis.")
  }

  return {
    tahun,
    judul: judulPenyakitOtomatis(tahun),
    sumber,
    gambar: gambar || null,
    gambarBaru: unggahan,
  }
}

export async function buatPenyakit(formData) {
  try {
    const { gambarBaru, ...data } = await bacaForm(formData, { wajibGambar: true })
    await prisma.infografisPenyakit.create({ data })
    revalidatePenyakit()
  } catch (error) {
    return pesanPrisma(error)
  }
  redirect("/admin/penyakit?pesan=tersimpan")
}

export async function ubahPenyakit(id, formData) {
  try {
    const lama = await prisma.infografisPenyakit.findUnique({ where: { id } })
    if (!lama) throw new Error("Infografis tidak ditemukan.")

    const { gambarBaru, ...data } = await bacaForm(formData, {
      wajibGambar: false,
      gambarLama: lama.gambar,
      tahunTetap: lama.tahun,
    })

    await prisma.infografisPenyakit.update({ where: { id }, data })
    if (gambarBaru && lama.gambar && lama.gambar !== gambarBaru) {
      await hapusGambarPenyakit(lama.gambar)
    }
    revalidatePenyakit()
  } catch (error) {
    return pesanPrisma(error)
  }
  redirect("/admin/penyakit?pesan=tersimpan")
}

export async function hapusPenyakit(formData) {
  try {
    const id = String(formData.get("id") || "")
    if (!id) return { error: "Data tidak ditemukan." }
    const lama = await prisma.infografisPenyakit.findUnique({ where: { id } })
    await prisma.infografisPenyakit.delete({ where: { id } })
    if (lama?.gambar) await hapusGambarPenyakit(lama.gambar)
    revalidatePenyakit()
    return { sukses: true }
  } catch (error) {
    return tangkapAksi(error)
  }
}
