"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { tangkapAksi } from "@/lib/aksi-hasil"
import { formatTanggal } from "@/lib/admin"
import { prisma } from "@/lib/prisma"
import { hapusBaganOrganisasi, simpanBaganOrganisasi } from "@/lib/unggah-organisasi"

function revalidateOrganisasi() {
  revalidatePath("/admin/organisasi")
  revalidatePath("/profil/organisasi")
}

async function bacaForm(formData, { gambarLama } = {}) {
  const judul = String(formData.get("judul") || "").trim()
  const keterangan = String(formData.get("keterangan") || "").trim()
  const hapusGambar = String(formData.get("hapusGambar") || "") === "1"
  const unggahan = await simpanBaganOrganisasi(formData.get("gambar"))
  const gambar = hapusGambar && !unggahan ? "" : unggahan || gambarLama || ""

  if (!judul || !keterangan) {
    throw new Error("Lengkapi judul dan keterangan.")
  }
  if (!gambar) {
    throw new Error("Unggah bagan struktur organisasi.")
  }

  return {
    judul,
    keterangan,
    gambar: gambar || null,
    diunggah: formatTanggal(new Date()),
    gambarBaru: unggahan,
    hapusGambar,
  }
}

export async function simpanOrganisasi(formData) {
  try {
    const lama = await prisma.organisasi.findUnique({ where: { id: "organisasi" } })
    const { gambarBaru, hapusGambar, ...data } = await bacaForm(formData, {
      gambarLama: lama?.gambar,
    })

    await prisma.organisasi.upsert({
      where: { id: "organisasi" },
      create: { id: "organisasi", ...data },
      update: data,
    })

    if ((gambarBaru || hapusGambar) && lama?.gambar && lama.gambar !== data.gambar) {
      await hapusBaganOrganisasi(lama.gambar)
    }
    revalidateOrganisasi()
  } catch (error) {
    return tangkapAksi(error)
  }
  redirect("/admin/organisasi?pesan=tersimpan")
}
