"use client"

import React from 'react'
import { ArrowRight, ShieldCheck, Activity, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-background py-12 md:py-20 lg:py-24">
      {/* Efek hiasan latar belakang halus ala premium minimalis */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 items-center">
          
          {/* KOLOM KIRI: Teks & Call to Action */}
          <div className="flex flex-col justify-center space-y-6 lg:col-span-6 text-center lg:text-left">
            {/* Badge Info Kecil */}
            <div className="inline-flex items-center gap-2 self-center lg:self-start rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground border">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              <span>Layanan Kesehatan Resmi Boven Digoel</span>
            </div>

            {/* Judul Utama */}
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl leading-[1.1]">
              Mewujudkan Boven DIgoel <br className="hidden sm:inline" />
              <span className="text-primary">Sehat & Tangguh</span>
            </h1>

            {/* Deskripsi Pendek */}
            <p className="max-w-[600px] text-base text-muted-foreground sm:text-lg mx-auto lg:mx-0 font-normal leading-relaxed">
              Akses informasi layanan kesehatan, regulasi publik, perkembangan fasilitas medis, dan program pencegahan penyakit terkini di wilayah Kabupaten Boven Digoel.
            </p>

            {/* Tombol Aksi */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <Button size="lg" className="w-full sm:w-auto font-medium shadow-sm gap-2">
                Eksplorasi Layanan <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto font-medium">
                Kontak Darurat
              </Button>
            </div>

            {/* Statistik Singkat */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border max-w-[500px] mx-auto lg:mx-0">
              <div className="space-y-1">
                <p className="text-2xl font-bold text-foreground">20+</p>
                <p className="text-xs text-muted-foreground font-medium">Puskesmas Distrik</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-foreground">300+</p>
                <p className="text-xs text-muted-foreground font-medium">Puskesmas Kelurahan</p>
              </div>
            </div>
          </div>

          {/* KOLOM KANAN: Placeholder Gambar */}
          <div className="lg:col-span-6 flex justify-center items-center w-full">
            <div className="relative w-full max-w-[540px] aspect-[4/3] rounded-2xl border bg-muted/40 p-4 shadow-sm backdrop-blur-sm">
              {/* Box Placeholder Dalam */}
              <div className="w-full h-full rounded-xl border border-dashed border-muted-foreground/20 flex flex-col items-center justify-center bg-muted/30 text-muted-foreground select-none p-6 text-center">
                <div className="p-3 bg-background rounded-xl border shadow-sm mb-3 text-primary">
                  <Activity className="h-6 w-6 animate-pulse" />
                </div>
                <p className="font-medium text-sm text-foreground">Hero Image Placeholder</p>
                <p className="text-xs text-muted-foreground mt-1 max-w-[280px]">
                  Dimensi ideal: 4:3 (Contoh: 800x600px). Desain ilustrasi medis abstrak atau dokumentasi faskes.
                </p>
              </div>

              {/* Variasi dekorasi melayang kecil untuk mempercantik layout */}
              <div className="absolute -bottom-4 -left-4 hidden sm:flex items-center gap-3 bg-background border rounded-xl p-3 shadow-md">
                <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <Users className="h-4 w-4" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-foreground leading-none">16K+</span>
                  <span className="text-[10px] text-muted-foreground mt-0.5">Warga Terlayani</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}