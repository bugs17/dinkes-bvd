"use client"

import dynamic from "next/dynamic"

const KlinikUtamaPeta = dynamic(
  () => import("@/components/front/klinik-utama-peta"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[28rem] items-center justify-center bg-muted text-sm text-muted-foreground">
        Memuat peta klinik utama…
      </div>
    ),
  }
)

export function KlinikUtamaPetaLoader({ klinikIdAwal }) {
  return (
    <div className="h-full">
      <KlinikUtamaPeta klinikIdAwal={klinikIdAwal} />
    </div>
  )
}
