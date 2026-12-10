"use client"

import { DokumenArsip } from "@/components/front/dokumen-arsip"
import { renjaList } from "@/lib/dokumen-arsip"

export function DokumenRenja() {
  return (
    <DokumenArsip
      judul="Dokumen RENJA"
      ringkasan="Rencana Kerja Dinas Kesehatan Kabupaten Boven Digoel. Pilih tahun untuk melihat dokumen sebelumnya."
      labelPilih="Pilih tahun"
      labelJenis="Rencana Kerja"
      labelKosong="Rencana kerja"
      daftar={renjaList}
    />
  )
}
