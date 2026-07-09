"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { Menu, Search, Phone, Mail, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export function Navbar() {
  const [searchQuery, setSearchQuery] = useState("")

  // Dummy menu data
  const menuItems = [
    { title: 'Beranda', href: '/' },
    { title: 'Profil', href: '#' },
    { title: 'Layanan', href: '#' },
    { title: 'Informasi Publik', href: '#' },
    { title: 'Berita', href: '#' },
    { title: 'Kontak', href: '#' },
  ]

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (!searchQuery.trim()) return
    
    alert(`Mencari: ${searchQuery}`)
  }

  return (
    <header className="w-full border-b bg-background sticky top-0 z-50">
      {/* 1. TOP BAR (Informasi Kontak Singkat) */}
      <div className="w-full bg-muted text-muted-foreground text-xs border-b hidden md:block">
        <div className="container mx-auto px-4 h-10 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5" /> Call Center: 112 / 119
            </span>
            <span className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5" /> dinkes@bovendigoelkab.go.id
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 cursor-pointer hover:text-foreground transition-colors">
              {/* <Globe className="h-3.5 w-3.5" /> ID | EN */}
            </span>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVBAR */}
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo & Identitas */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg shadow-sm">
            J
          </div>
          <div className="flex flex-col justify-center">
            <span className="font-bold text-sm sm:text-base tracking-tight text-foreground leading-tight group-hover:text-primary transition-colors">
              DINAS KESEHATAN
            </span>
            <span className="text-xs text-muted-foreground font-medium tracking-wide">
              KABUPATEN BOVEN DIGOEL
            </span>
          </div>
        </Link>

        {/* Desktop Menu Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="px-4 py-2 text-sm font-medium rounded-md text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        {/* Right Actions (Search & Mobile Toggle) */}
        <div className="flex items-center gap-2">
          
          {/* SEARCH MODAL TRIGGER */}
          <Dialog>
            <DialogTrigger asChild>
              {/* Menggunakan div dengan role="button" untuk menghindari bersarangnya elemen <button> di dalam <button> */}
              <div 
                role="button" 
                tabIndex={0}
                className="inline-flex items-center justify-center h-9 w-9 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Search className="h-5 w-5" />
                <span className="sr-only">Cari</span>
              </div>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px] top-[20%] translate-y-0">
              <DialogHeader>
                <DialogTitle className="text-base font-semibold">Cari Informasi Kesehatan</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 mt-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Ketik kata kunci pencarian..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 text-sm bg-muted rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-foreground placeholder:text-muted-foreground"
                    autoFocus
                  />
                </div>
                <Button type="submit" size="sm">Cari</Button>
              </form>
            </DialogContent>
          </Dialog>

          {/* Tombol Aksi Utama */}
          <Button size="sm" className="hidden sm:inline-flex shadow-sm">
            SatuSehat
          </Button>

          {/* Mobile Menu Button */}
          <Button variant="outline" size="icon" className="lg:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Buka Menu</span>
          </Button>
        </div>
      </div>
    </header>
  )
}