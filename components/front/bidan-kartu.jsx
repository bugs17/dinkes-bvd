"use client"

import { MapPin, Phone, Clock } from "lucide-react"
import { bidanList } from "@/lib/bidan"
import { Reveal } from "@/components/front/reveal"
import { FaskesKartuKosong } from "@/components/front/faskes-kosong"

export function BidanKartu({ onLihatPeta }) {
  if (bidanList.length === 0) {
    return <FaskesKartuKosong label="bidan praktek mandiri" />
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:py-10">
      <p className="text-sm text-muted-foreground">
        {bidanList.length} bidan praktek mandiri terdaftar
      </p>
      <ul className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {bidanList.map((item, index) => (
          <Reveal as="li" key={item.id} delay={index * 70}>
            <article className="flex h-full flex-col border border-border bg-background">
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={item.foto[0]}
                  alt={`Foto ${item.nama}`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col px-4 py-4">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                  {item.status}
                </p>
                <h2 className="mt-0.5 font-serif text-lg text-foreground">
                  {item.nama}
                </h2>
                <p className="mt-1 text-sm text-foreground/90">{item.bidan}</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {item.layanan.map((layanan) => (
                    <li
                      key={layanan}
                      className="border border-border px-2 py-0.5 text-[11px] text-foreground"
                    >
                      {layanan}
                    </li>
                  ))}
                </ul>
                <dl className="mt-3 space-y-2 text-sm text-foreground/90">
                  <div className="flex gap-2">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <div>
                      <dt className="sr-only">Alamat</dt>
                      <dd>{item.alamat}</dd>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <div>
                      <dt className="sr-only">Telepon</dt>
                      <dd>{item.telepon}</dd>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <div>
                      <dt className="sr-only">Jam layanan</dt>
                      <dd>{item.jam}</dd>
                    </div>
                  </div>
                </dl>
                <button
                  type="button"
                  onClick={() => onLihatPeta(item.id)}
                  className="mt-4 inline-flex h-8 items-center justify-center border border-border px-3 text-sm text-foreground hover:bg-muted"
                >
                  Lihat di peta
                </button>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}
