"use client"

import dynamic from "next/dynamic"

const ApotekPeta = dynamic(() => import("@/components/front/apotek-peta"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[28rem] items-center justify-center bg-muted text-sm text-muted-foreground">
      Memuat peta apotek…
    </div>
  ),
})

export function ApotekPetaLoader({ apotekIdAwal }) {
  return (
    <div className="h-full">
      <ApotekPeta apotekIdAwal={apotekIdAwal} />
    </div>
  )
}
