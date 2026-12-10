"use client"

import { DokumenArsip } from "@/components/front/dokumen-arsip"
import { spmList } from "@/lib/dokumen-arsip"

export function DokumenSpm() {
  return (
    <DokumenArsip
      judul="Laporan SPM"
      ringkasan="Laporan Standar Pelayanan Minimal bidang kesehatan Dinas Kesehatan Kabupaten Boven Digoel. Pilih tahun untuk melihat laporan sebelumnya."
      labelPilih="Pilih tahun"
      labelJenis="Standar Pelayanan Minimal"
      labelKosong="Laporan SPM"
      daftar={spmList}
    />
  )
}
