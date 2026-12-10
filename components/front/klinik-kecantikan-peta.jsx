"use client"

import { useEffect, useMemo, useState } from "react"
import { createPortal } from "react-dom"
import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet"
import L from "leaflet"
import { AnimatePresence, motion } from "motion/react"
import { X } from "lucide-react"
import {
  klinikKecantikanList,
  klinikKecantikanPetaTengah,
} from "@/lib/klinik-kecantikan"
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
            <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/>
            <path d="M20 2v4"/>
            <path d="M22 4h-4"/>
            <circle cx="4" cy="20" r="2"/>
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

export default function KlinikKecantikanPeta({ klinikIdAwal = null }) {
  const [terpilih, setTerpilih] = useState(
    () => klinikKecantikanList.find((item) => item.id === klinikIdAwal) ?? null
  )
  const [fotoAktif, setFotoAktif] = useState(0)
  const [siapPortal, setSiapPortal] = useState(false)

  const ikonById = useMemo(() => {
    const ikon = {}
    for (const item of klinikKecantikanList) {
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

  const kosong = klinikKecantikanList.length === 0

  return (
    <div className="relative isolate z-0 h-full min-h-[28rem] w-full">
      <MapContainer
        center={klinikKecantikanPetaTengah}
        zoom={14}
        className="h-full w-full"
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <PetaFokus item={terpilih} />
        {klinikKecantikanList.map((item) => (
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

      {kosong ? (
        <FaskesPetaKosong label="klinik kecantikan" />
      ) : (
        <p className="pointer-events-none absolute left-16 top-3 z-[500] bg-background/90 border border-border px-3 py-1.5 text-xs text-foreground">
          {klinikKecantikanList.length} klinik kecantikan terdaftar
        </p>
      )}

      {siapPortal &&
        createPortal(
          <AnimatePresence>
            {terpilih && (
              <div className="pointer-events-none fixed inset-x-0 bottom-0 top-[calc(2rem+3px)] z-[2000]">
                <motion.button
                  type="button"
                  aria-label="Tutup profil klinik"
                  className="pointer-events-auto absolute inset-0 bg-black/35"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setTerpilih(null)}
                />
                <motion.aside
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="klinik-kecantikan-drawer-title"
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
                        id="klinik-kecantikan-drawer-title"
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
                          Praktek
                        </dt>
                        <dd className="mt-1.5 flex flex-wrap gap-1.5">
                          {terpilih.praktek.map((item) => (
                            <span
                              key={item}
                              className="border border-border px-2 py-0.5 text-[11px] text-foreground"
                            >
                              {item}
                            </span>
                          ))}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">
                          Dokter
                        </dt>
                        <dd className="mt-1 space-y-1 text-foreground">
                          {terpilih.dokter.map((dokter) => (
                            <p key={dokter.nama}>
                              {dokter.nama}
                              <span className="text-muted-foreground">
                                {" "}
                                · {dokter.praktek}
                              </span>
                            </p>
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
