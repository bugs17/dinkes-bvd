"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { tangkapAksi } from "@/lib/aksi-hasil"
import { hrefPublikDokumen, jenisDokumen, urutanDariLabel } from "@/lib/dokumen-jenis"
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
  const label = String(formData.get("label") || "").trim()
  const judul = String(formData.get("judul") || "").trim()
  const urutanAngka = Number.parseInt(String(formData.get("urutan") || ""), 10)
  const urutan = Number.isFinite(urutanAngka) ? urutanAngka : urutanDariLabel(label)
  const unggahan = await simpanBerkasDokumen(formData.get("berkas"))
  const berkas = unggahan || berkasLama || ""

  if (!jenis) {
    throw new Error("Pilih jenis dokumen.")
  }
  if (!label || !judul) {
    throw new Error("Lengkapi label dan judul.")
  }
  if (wajibBerkas && !berkas) {
    throw new Error("Unggah berkas PDF.")
  }

  return {
    jenis,
    label,
    judul,
    urutan,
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
