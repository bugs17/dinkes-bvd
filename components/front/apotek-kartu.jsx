"use client"

import { MapPin, Phone, Clock } from "lucide-react"
import { apotekList } from "@/lib/apotek"
import { Reveal } from "@/components/front/reveal"
import { FaskesKartuKosong } from "@/components/front/faskes-kosong"

export function ApotekKartu({ onLihatPeta }) {
  if (apotekList.length === 0) {
    return <FaskesKartuKosong label="apotek" />
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:py-10">
      <p className="text-sm text-muted-foreground">
        {apotekList.length} apotek terdaftar
      </p>
      <ul className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {apotekList.map((apotek, index) => (
          <Reveal as="li" key={apotek.id} delay={index * 70}>
            <article className="flex h-full flex-col border border-border bg-background">
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={apotek.foto[0]}
                  alt={`Foto ${apotek.nama}`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col px-4 py-4">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                  {apotek.status}
                </p>
                <h2 className="mt-0.5 font-serif text-lg text-foreground">
                  {apotek.nama}
                </h2>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {apotek.praktek.map((item) => (
                    <li
                      key={item}
                      className="border border-border px-2 py-0.5 text-[11px] text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <dl className="mt-3 space-y-2 text-sm text-foreground/90">
                  <div className="flex gap-2">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <div>
                      <dt className="sr-only">Alamat</dt>
                      <dd>{apotek.alamat}</dd>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <div>
                      <dt className="sr-only">Telepon</dt>
                      <dd>{apotek.telepon}</dd>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <div>
                      <dt className="sr-only">Jam layanan</dt>
                      <dd>{apotek.jam}</dd>
                    </div>
                  </div>
                </dl>
                <p className="mt-3 text-xs text-muted-foreground">
                  {apotek.apoteker}
                </p>
                <button
                  type="button"
                  onClick={() => onLihatPeta(apotek.id)}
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
