"use client"

import dynamic from "next/dynamic"

const BidanPeta = dynamic(() => import("@/components/front/bidan-peta"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[28rem] items-center justify-center bg-muted text-sm text-muted-foreground">
      Memuat peta bidan praktek mandiri…
    </div>
  ),
})

export function BidanPetaLoader({ bidanIdAwal }) {
  return (
    <div className="h-full">
      <BidanPeta bidanIdAwal={bidanIdAwal} />
    </div>
  )
}
