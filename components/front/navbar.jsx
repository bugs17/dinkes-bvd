"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Menu, Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { DesktopNav, MobileNav } from "@/components/front/nav-menu"
import { ThemeToggle } from "@/components/front/theme-toggle"
import { toastError, toastPeringatan } from "@/components/toast/aksi"

function IconFacebook({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H6v4h3v8h4v-8h3.2L17 11h-4V9c0-.6.4-1 1-1Z" />
    </svg>
  )
}

function IconInstagram({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

function IconYoutube({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M22.5 7.2a3.2 3.2 0 0 0-2.2-2.3C18.4 4.5 12 4.5 12 4.5s-6.4 0-8.3.4A3.2 3.2 0 0 0 1.5 7.2 33 33 0 0 0 1.1 12a33 33 0 0 0 .4 4.8 3.2 3.2 0 0 0 2.2 2.3c1.9.4 8.3.4 8.3.4s6.4 0 8.3-.4a3.2 3.2 0 0 0 2.2-2.3 33 33 0 0 0 .4-4.8 33 33 0 0 0-.4-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z" />
    </svg>
  )
}

export function Navbar({ sticky = true }) {
  const [searchQuery, setSearchQuery] = useState("")
  const [menuOpen, setMenuOpen] = useState(false)

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (!searchQuery.trim()) {
      toastError("Masukkan kata kunci pencarian.")
      return
    }
    toastPeringatan(`Pencarian belum terhubung ke data. Kata kunci: ${searchQuery}`)
  }

  return (
    <header
      className={`w-full bg-background border-b border-border ${
        sticky ? "sticky top-0 z-50" : ""
      }`}
    >
      <div className="bg-primary text-primary-foreground text-[11px] tracking-wide">
        <div className="mx-auto max-w-6xl px-4 h-8 flex items-center justify-between">
          <p>Pemerintah Kabupaten Boven Digoel</p>
          <div className="flex items-center gap-3">
            <a
              href="https://maps.app.goo.gl/NCMAyt7TU5j1rpU5A"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:block max-w-[28rem] lg:max-w-none truncate hover:underline underline-offset-2"
              title="Buka lokasi kantor di Google Maps"
            >
              Jl. Trans Papua No.Km, RW.5, Persatuan, Kec. Mandobo, Kabupaten Boven Digoel, Papua Selatan 99663
            </a>
            <nav className="flex items-center gap-1.5" aria-label="Media sosial">
              <a
                href="#"
                aria-label="Facebook"
                className="inline-flex items-center justify-center size-6 text-primary-foreground/80 hover:text-primary-foreground"
              >
                <IconFacebook className="h-3.5 w-3.5" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="inline-flex items-center justify-center size-6 text-primary-foreground/80 hover:text-primary-foreground"
              >
                <IconInstagram className="h-3.5 w-3.5" />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="inline-flex items-center justify-center size-6 text-primary-foreground/80 hover:text-primary-foreground"
              >
                <IconYoutube className="h-3.5 w-3.5" />
              </a>
            </nav>
          </div>
        </div>
      </div>

      <div className="h-[3px] bg-[#8B3A2A]" />

      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between gap-4 py-3 md:py-4">
          <Link href="/" className="flex items-center gap-3 min-w-0">
            <img
              src="/logo.png"
              alt="Lambang Kabupaten Boven Digoel"
              className="h-11 w-11 shrink-0 object-contain"
            />
            <span className="flex flex-col min-w-0">
              <span className="font-serif text-[15px] sm:text-lg leading-tight text-foreground">
                Dinas Kesehatan
              </span>
              <span className="text-[11px] sm:text-xs text-muted-foreground uppercase tracking-[0.14em]">
                Kabupaten Boven Digoel
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle />

            <Dialog>
              <DialogTrigger
                aria-label="Cari informasi"
                className="inline-flex items-center justify-center size-9 text-muted-foreground hover:text-foreground hover:bg-muted"
              >
                <Search className="h-4 w-4" />
              </DialogTrigger>
              <DialogContent className="sm:max-w-[480px]">
                <DialogHeader>
                  <DialogTitle>Cari di situs ini</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 mt-1">
                  <input
                    type="search"
                    placeholder="Nama puskesmas, program, berita…"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-background border border-input focus:outline-none focus:ring-2 focus:ring-ring text-foreground placeholder:text-muted-foreground"
                    autoFocus
                  />
                  <Button type="submit" size="sm">
                    Cari
                  </Button>
                </form>
              </DialogContent>
            </Dialog>

            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center size-9 text-foreground hover:bg-muted"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && <MobileNav onNavigate={() => setMenuOpen(false)} />}
      </div>

      <DesktopNav />
    </header>
  )
}
