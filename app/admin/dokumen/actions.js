"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { tangkapAksi } from "@/lib/aksi-hasil"
import { hrefPublikDokumen, jenisDokumen, judulDokumenOtomatis } from "@/lib/dokumen-jenis"
import { prisma } from "@/lib/prisma"
import { hapusBerkasDokumen, simpanBerkasDokumen } from "@/lib/unggah-dokumen"

function revalidateDokumen(jenis) {
  revalidatePath("/admin/dokumen")
  if (jenis) revalidatePath(hrefPublikDokumen(jenis))
  else {
    revalidatePath("/profil/dokumen-lakip")
    revalidatePath("/profil/dokumen-renja")
    revalidatePath("/profil/dokumen-renstra")
    revalidatePath("/profil/laporan-spm")
  }
}

async function bacaForm(formData, { wajibBerkas, berkasLama } = {}) {
  const jenis = jenisDokumen(formData.get("jenis"))
  const tahun = Number.parseInt(String(formData.get("tahun") || ""), 10)
  const unggahan = await simpanBerkasDokumen(formData.get("berkas"))
  const berkas = unggahan || berkasLama || ""
  const tahunIni = new Date().getFullYear() + 1

  if (!jenis) {
    throw new Error("Pilih jenis dokumen.")
  }
  if (!Number.isFinite(tahun) || tahun < 1990 || tahun > tahunIni) {
    throw new Error("Pilih tahun dokumen.")
  }
  if (wajibBerkas && !berkas) {
    throw new Error("Unggah berkas PDF.")
  }

  return {
    jenis,
    label: String(tahun),
    judul: judulDokumenOtomatis(jenis, tahun),
    urutan: tahun,
    berkas: berkas || null,
    berkasBaru: unggahan,
  }
}

export async function buatDokumen(formData) {
  let jenis = ""
  try {
    const { berkasBaru, ...data } = await bacaForm(formData, { wajibBerkas: true })
    jenis = data.jenis
    await prisma.dokumen.create({ data })
    revalidateDokumen(jenis)
  } catch (error) {
    return tangkapAksi(error)
  }
  redirect("/admin/dokumen?pesan=tersimpan")
}

export async function ubahDokumen(id, formData) {
  let jenis = ""
  try {
    const lama = await prisma.dokumen.findUnique({ where: { id } })
    if (!lama) throw new Error("Dokumen tidak ditemukan.")

    const { berkasBaru, ...data } = await bacaForm(formData, {
      wajibBerkas: false,
      berkasLama: lama.berkas,
    })
    jenis = data.jenis
    await prisma.dokumen.update({ where: { id }, data })
    if (berkasBaru && lama.berkas && lama.berkas !== berkasBaru) {
      await hapusBerkasDokumen(lama.berkas)
    }
    revalidateDokumen(jenis)
    if (lama.jenis !== jenis) revalidateDokumen(lama.jenis)
  } catch (error) {
    return tangkapAksi(error)
  }
  redirect("/admin/dokumen?pesan=tersimpan")
}

export async function hapusDokumen(formData) {
  try {
    const id = String(formData.get("id") || "")
    if (!id) return { error: "Data tidak ditemukan." }
    const lama = await prisma.dokumen.findUnique({ where: { id } })
    await prisma.dokumen.delete({ where: { id } })
    if (lama?.berkas) await hapusBerkasDokumen(lama.berkas)
    revalidateDokumen(lama?.jenis)
    return { sukses: true }
  } catch (error) {
    return tangkapAksi(error)
  }
}
