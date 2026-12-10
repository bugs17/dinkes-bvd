"use client"

import { DokumenArsip } from "@/components/front/dokumen-arsip"
import { lakipList } from "@/lib/dokumen-arsip"

export function DokumenLakip() {
  return (
    <DokumenArsip
      judul="Dokumen LAKIP"
      ringkasan="Laporan Kinerja Instansi Pemerintah Dinas Kesehatan Kabupaten Boven Digoel. Pilih tahun untuk melihat laporan sebelumnya."
      labelPilih="Pilih tahun"
      labelJenis="Laporan Kinerja Instansi Pemerintah"
      labelKosong="Laporan kinerja"
      daftar={lakipList}
    />
  )
}
