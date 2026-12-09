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

function Emblem({ className }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="19" fill="var(--primary)" />
      <circle
        cx="20"
        cy="20"
        r="16.5"
        fill="none"
        stroke="var(--primary-foreground)"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <path
        d="M8 24c4-6 7-4 12-8s7-1 12 4"
        fill="none"
        stroke="var(--primary-foreground)"
        strokeOpacity="0.7"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M20 11v6M17 14h6"
        stroke="var(--primary-foreground)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Navbar() {
  const [searchQuery, setSearchQuery] = useState("")
  const [menuOpen, setMenuOpen] = useState(false)

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (!searchQuery.trim()) return
    alert(`Mencari: ${searchQuery}`)
  }

  return (
    <header className="w-full bg-background border-b border-border sticky top-0 z-50">
      <div className="bg-primary text-primary-foreground text-[11px] tracking-wide">
        <div className="mx-auto max-w-6xl px-4 h-8 flex items-center justify-between">
          <p>Pemerintah Kabupaten Boven Digoel</p>
          <p className="hidden sm:block">Tanah Merah · Papua Selatan</p>
        </div>
      </div>

      <div className="h-[3px] bg-[#8B3A2A]" />

      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between gap-4 py-3 md:py-4">
          <Link href="/" className="flex items-center gap-3 min-w-0">
            <Emblem className="h-11 w-11 shrink-0" />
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
