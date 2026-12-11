"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { tangkapAksi } from "@/lib/aksi-hasil"
import { prisma } from "@/lib/prisma"
import { hapusBerkasUnduhan, simpanBerkasUnduhan } from "@/lib/unggah-unduhan"

function revalidateUnduhan() {
  revalidatePath("/admin/unduhan")
  revalidatePath("/publikasi/unduhan")
}

async function bacaForm(formData, { wajibBerkas, berkasLama, formatLama, ukuranLama } = {}) {
  const judul = String(formData.get("judul") || "").trim()
  const ringkasan = String(formData.get("ringkasan") || "").trim()
  const kategori = String(formData.get("kategori") || "").trim()
  const tanggal = String(formData.get("tanggal") || "").trim()
  const unggahan = await simpanBerkasUnduhan(formData.get("berkas"))
  const berkas = unggahan?.url || berkasLama || ""
  const format = unggahan?.format || formatLama || ""
  const ukuran = unggahan?.ukuran || ukuranLama || ""

  if (!judul || !ringkasan || !kategori || !tanggal) {
    throw new Error("Lengkapi judul, kategori, tanggal, dan ringkasan.")
  }
  if (wajibBerkas && !berkas) {
    throw new Error("Unggah berkas unduhan.")
  }

  return {
    judul,
    ringkasan,
    kategori,
    format,
    ukuran,
    berkas,
    tanggal: new Date(`${tanggal}T00:00:00.000Z`),
    berkasBaru: unggahan?.url || "",
  }
}

export async function buatUnduhan(formData) {
  try {
    const { berkasBaru, ...data } = await bacaForm(formData, { wajibBerkas: true })
    await prisma.unduhan.create({ data })
    revalidateUnduhan()
  } catch (error) {
    return tangkapAksi(error)
  }
  redirect("/admin/unduhan?pesan=tersimpan")
}

export async function ubahUnduhan(id, formData) {
  try {
    const lama = await prisma.unduhan.findUnique({ where: { id } })
    if (!lama) throw new Error("Unduhan tidak ditemukan.")

    const { berkasBaru, ...data } = await bacaForm(formData, {
      wajibBerkas: false,
      berkasLama: lama.berkas,
      formatLama: lama.format,
      ukuranLama: lama.ukuran,
    })

    await prisma.unduhan.update({ where: { id }, data })
    if (berkasBaru && lama.berkas && lama.berkas !== berkasBaru) {
      await hapusBerkasUnduhan(lama.berkas)
    }
    revalidateUnduhan()
  } catch (error) {
    return tangkapAksi(error)
  }
  redirect("/admin/unduhan?pesan=tersimpan")
}

export async function hapusUnduhan(formData) {
  try {
    const id = String(formData.get("id") || "")
    if (!id) return { error: "Data tidak ditemukan." }
    const lama = await prisma.unduhan.findUnique({ where: { id } })
    await prisma.unduhan.delete({ where: { id } })
    if (lama?.berkas) await hapusBerkasUnduhan(lama.berkas)
    revalidateUnduhan()
    return { sukses: true }
  } catch (error) {
    return tangkapAksi(error)
  }
}
