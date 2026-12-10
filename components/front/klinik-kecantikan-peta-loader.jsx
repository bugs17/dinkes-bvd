"use client"

import dynamic from "next/dynamic"

const KlinikKecantikanPeta = dynamic(
  () => import("@/components/front/klinik-kecantikan-peta"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[28rem] items-center justify-center bg-muted text-sm text-muted-foreground">
        Memuat peta klinik kecantikan…
      </div>
    ),
  }
)

export function KlinikKecantikanPetaLoader({ klinikIdAwal }) {
  return (
    <div className="h-full">
      <KlinikKecantikanPeta klinikIdAwal={klinikIdAwal} />
    </div>
  )
}
