"use client"

import React from 'react'
import { PhoneCall, MapPin, Calendar, Bed, ArrowUpRight } from 'lucide-react'

export function QuickLinks() {
  const links = [
    {
      title: "Gawat Darurat 119",
      description: "Layanan ambulance dan penanganan medis darurat 24 jam.",
      icon: PhoneCall,
      color: "text-red-600 bg-red-500/10 border-red-500/20",
      href: "#"
    },
    {
      title: "Cari Fasilitas Kesehatan",
      description: "Temukan lokasi Puskesmas dan Rumah Sakit terdekat dari posisi Anda.",
      icon: MapPin,
      color: "text-blue-600 bg-blue-500/10 border-blue-500/20",
      href: "#"
    },
    {
      title: "Antrean Online",
      description: "Ambil nomor antrean pendaftaran faskes secara digital.",
      icon: Calendar,
      color: "text-primary bg-primary/10 border-primary/20",
      href: "#"
    },
    {
      title: "Ketersediaan Kamar",
      description: "Pantau info real-time sisa bed rawat inap di RSUD Jakarta.",
      icon: Bed,
      color: "text-amber-600 bg-amber-500/10 border-amber-500/20",
      href: "#"
    }
  ]

  return (
    <section className="relative w-full overflow-hidden">
      
      {/* Background Split Layer menggunakan utility warna primary */}
      <div className="absolute inset-0 flex flex-col pointer-events-none -z-10">
        <div className="h-1/2 bg-background" />
        <div className="h-1/2 bg-primary/[0.70] border-t border-primary/20" />
      </div>

      {/* Konten Utama */}
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8 text-center md:text-left">
          <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            Akses Cepat Layanan Kesehatan
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Temukan informasi dan layanan publik yang paling sering dibutuhkan warga dengan cepat.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((link, index) => {
            const IconComponent = link.icon
            return (
              <a
                key={index}
                href={link.href}
                className="group relative rounded-xl border bg-card p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-primary/40 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className={`h-10 w-10 rounded-lg border flex items-center justify-center ${link.color}`}>
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors flex items-center gap-1">
                      {link.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {link.description}
                    </p>
                  </div>
                </div>
                
                <div className="mt-4 flex justify-end text-muted-foreground group-hover:text-primary transition-colors">
                  <ArrowUpRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}