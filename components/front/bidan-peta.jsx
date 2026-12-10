"use client"

import { useEffect, useMemo, useState } from "react"
import { createPortal } from "react-dom"
import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet"
import L from "leaflet"
import { AnimatePresence, motion } from "motion/react"
import { X } from "lucide-react"
import { bidanList, bidanPetaTengah } from "@/lib/bidan"
import { FaskesPetaKosong } from "@/components/front/faskes-kosong"
import "leaflet/dist/leaflet.css"

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/"/g, "&quot;")
}

function pinIcon(item, aktif) {
  return L.divIcon({
    className: "apotek-marker",
    iconSize: [168, 70],
    iconAnchor: [84, 70],
    html: `<span class="apotek-marker-inner">
      <span class="apotek-marker-nama">${escapeHtml(item.nama)}</span>
      <span class="apotek-marker-pin${aktif ? " is-active" : ""}" aria-hidden="true">
        <span class="apotek-marker-head">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/>
            <path d="M15 12h.01"/>
            <path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/>
            <path d="M9 12h.01"/>
          </svg>
        </span>
        <span class="apotek-marker-tip"></span>
      </span>
    </span>`,
  })
}

function PetaFokus({ item }) {
  const map = useMap()

  useEffect(() => {
    if (!item) return
    map.flyTo(item.koordinat, Math.max(map.getZoom(), 15), { duration: 0.6 })
  }, [item, map])

  return null
}

export default function BidanPeta({ bidanIdAwal = null }) {
  const [terpilih, setTerpilih] = useState(
    () => bidanList.find((item) => item.id === bidanIdAwal) ?? null
  )
  const [fotoAktif, setFotoAktif] = useState(0)
  const [siapPortal, setSiapPortal] = useState(false)

  const ikonById = useMemo(() => {
    const ikon = {}
    for (const item of bidanList) {
      ikon[item.id] = {
        biasa: pinIcon(item, false),
        aktif: pinIcon(item, true),
      }
    }
    return ikon
  }, [])

  useEffect(() => {
    setSiapPortal(true)
  }, [])

  useEffect(() => {
    setFotoAktif(0)
  }, [terpilih])

  useEffect(() => {
    if (!terpilih) return undefined
    const onKey = (event) => {
      if (event.key === "Escape") setTerpilih(null)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [terpilih])

  return (
    <div className="relative isolate z-0 h-full min-h-[28rem] w-full">
      <MapContainer
        center={bidanPetaTengah}
        zoom={14}
        className="h-full w-full"
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <PetaFokus item={terpilih} />
        {bidanList.map((item) => (
          <Marker
            key={item.id}
            position={item.koordinat}
            icon={
              terpilih?.id === item.id
                ? ikonById[item.id].aktif
                : ikonById[item.id].biasa
            }
            eventHandlers={{
              click: () => setTerpilih(item),
            }}
          />
        ))}
      </MapContainer>

      {bidanList.length === 0 ? (
        <FaskesPetaKosong label="bidan praktek mandiri" />
      ) : (
        <p className="pointer-events-none absolute left-16 top-3 z-[500] bg-background/90 border border-border px-3 py-1.5 text-xs text-foreground">
          {bidanList.length} bidan praktek mandiri terdaftar
        </p>
      )}

      {siapPortal &&
        createPortal(
          <AnimatePresence>
            {terpilih && (
              <div className="pointer-events-none fixed inset-x-0 bottom-0 top-[calc(2rem+3px)] z-[2000]">
                <motion.button
                  type="button"
                  aria-label="Tutup profil bidan"
                  className="pointer-events-auto absolute inset-0 bg-black/35"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setTerpilih(null)}
                />
                <motion.aside
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="bidan-drawer-title"
                  className="pointer-events-auto absolute inset-y-0 right-0 w-full max-w-lg overflow-y-auto border-l border-border bg-background shadow-xl"
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-border bg-background px-4 py-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                        {terpilih.status}
                      </p>
                      <h2
                        id="bidan-drawer-title"
                        className="font-serif text-lg text-foreground"
                      >
                        {terpilih.nama}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTerpilih(null)}
                      className="inline-flex size-9 items-center justify-center text-foreground hover:bg-muted"
                      aria-label="Tutup"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="space-y-5 px-4 py-4">
                    <div className="aspect-[4/3] overflow-hidden border border-border bg-muted">
                      <img
                        src={terpilih.foto[fotoAktif]}
                        alt={`Foto ${terpilih.nama}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    {terpilih.foto.length > 1 && (
                      <ul className="flex gap-2 overflow-x-auto">
                        {terpilih.foto.map((src, index) => (
                          <li key={src}>
                            <button
                              type="button"
                              onClick={() => setFotoAktif(index)}
                              className={`block h-16 w-20 overflow-hidden border ${
                                index === fotoAktif
                                  ? "border-foreground"
                                  : "border-border"
                              }`}
                            >
                              <img
                                src={src}
                                alt=""
                                className="h-full w-full object-cover"
                              />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}

                    <dl className="space-y-3 text-sm">
                      <div>
                        <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">
                          Bidan
                        </dt>
                        <dd className="mt-0.5 text-foreground">{terpilih.bidan}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">
                          Layanan
                        </dt>
                        <dd className="mt-1.5 flex flex-wrap gap-1.5">
                          {terpilih.layanan.map((layanan) => (
                            <span
                              key={layanan}
                              className="border border-border px-2 py-0.5 text-[11px] text-foreground"
                            >
                              {layanan}
                            </span>
                          ))}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">
                          Alamat
                        </dt>
                        <dd className="mt-0.5 text-foreground">{terpilih.alamat}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">
                          Telepon
                        </dt>
                        <dd className="mt-0.5 text-foreground">{terpilih.telepon}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">
                          Jam layanan
                        </dt>
                        <dd className="mt-0.5 text-foreground">{terpilih.jam}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">
                          Izin
                        </dt>
                        <dd className="mt-0.5 text-foreground">{terpilih.izin}</dd>
                      </div>
                    </dl>
                  </div>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  )
}
