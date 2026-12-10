"use client"

import { DokumenArsip } from "@/components/front/dokumen-arsip"
import { renstraList } from "@/lib/dokumen-arsip"

export function DokumenRenstra() {
  return (
    <DokumenArsip
      judul="Dokumen RENSTRA"
      ringkasan="Rencana Strategis Dinas Kesehatan Kabupaten Boven Digoel disusun per lima tahun. Pilih periode untuk melihat dokumen sebelumnya."
      labelPilih="Pilih periode"
      labelJenis="Rencana Strategis"
      labelKosong="Rencana strategis"
      daftar={renstraList}
    />
  )
}
