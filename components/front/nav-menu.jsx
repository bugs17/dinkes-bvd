"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

function isPathActive(href, pathname) {
  if (!href) return false
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(`${href}/`)
}

function isItemActive(item, pathname) {
  if (item.href) return isPathActive(item.href, pathname)
  if (item.children) {
    return item.children.some((child) => isItemActive(child, pathname))
  }
  return false
}

function activeBranchTitle(items, pathname) {
  const match = items.find(
    (item) => item.children && isItemActive(item, pathname)
  )
  return match?.title ?? null
}

export const menuItems = [
  { title: "Beranda", href: "/" },
  {
    title: "Layanan Publik",
    children: [
      {
        title: "Rekom Operasional",
        children: [
          { title: "Apotek", href: "/layanan-publik/rekom-operasional/apotek" },
          {
            title: "Bidan Praktek Mandiri",
            href: "/layanan-publik/rekom-operasional/bidan-praktek-mandiri",
          },
          {
            title: "Klinik Utama",
            href: "/layanan-publik/rekom-operasional/klinik-utama",
          },
          {
            title: "Klinik Kecantikan",
            href: "/layanan-publik/rekom-operasional/klinik-kecantikan",
          },
        ],
      },
    ],
  },
  { title: "Berita", href: "/berita" },
  {
    title: "Profil",
    children: [
      { title: "Organisasi", href: "/profil/organisasi" },
      { title: "Profil Dinas", href: "/profil/profil-dinas" },
      { title: "Dokumen LAKIP", href: "/profil/dokumen-lakip" },
      { title: "Dokumen RENJA", href: "/profil/dokumen-renja" },
      { title: "Dokumen RENSTRA", href: "/profil/dokumen-renstra" },
      { title: "Laporan SPM", href: "/profil/laporan-spm" },
      { title: "10 Besar Penyakit", href: "/profil/10-besar-penyakit" },
    ],
  },
  {
    title: "UPT Dinas",
    children: [
      {
        title: "Distrik 1",
        children: [
          { title: "Puskesmas 1", href: "/upt-dinas/distrik-1/puskesmas-1" },
          { title: "Puskesmas 2", href: "/upt-dinas/distrik-1/puskesmas-2" },
        ],
      },
      {
        title: "Distrik 2",
        children: [
          { title: "Puskesmas 1", href: "/upt-dinas/distrik-2/puskesmas-1" },
          { title: "Puskesmas 2", href: "/upt-dinas/distrik-2/puskesmas-2" },
        ],
      },
      {
        title: "Distrik 3",
        children: [
          { title: "Puskesmas 1", href: "/upt-dinas/distrik-3/puskesmas-1" },
          { title: "Puskesmas 2", href: "/upt-dinas/distrik-3/puskesmas-2" },
        ],
      },
      { title: "RSUD", href: "/upt-dinas/rsud" },
      { title: "RSB", href: "/upt-dinas/rsb" },
    ],
  },
  {
    title: "Publikasi",
    children: [
      { title: "Unduhan", href: "/publikasi/unduhan" },
      { title: "Galeri", href: "/publikasi/galeri" },
    ],
  },
]

const itemClass =
  "flex w-full items-center justify-between gap-4 px-3 py-2 text-[13px] text-foreground/90 hover:bg-muted hover:text-foreground text-left"

const itemAktifClass =
  "bg-primary/20 text-primary font-medium hover:bg-primary/25 hover:text-primary"

const topClass =
  "relative flex h-10 items-center px-3 text-[13px]"

const topAktifClass =
  "font-medium text-primary after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:bg-primary"

const topIdleClass =
  "text-foreground/80 hover:text-foreground"

function DropdownPanel({ items, align = "left", flyout = "right" }) {
  const pathname = usePathname()

  return (
    <ul
      className={cn(
        "min-w-[13.5rem] border border-border bg-background py-1 shadow-sm",
        align === "right" ? "ml-auto" : null
      )}
    >
      {items.map((item) => {
        const aktif = isItemActive(item, pathname)
        return (
          <li key={item.title} className="relative group/sub">
            {item.children ? (
              <>
                <button
                  type="button"
                  className={cn(itemClass, aktif && itemAktifClass)}
                >
                  {item.title}
                  <ChevronRight
                    className={cn(
                      "h-3.5 w-3.5 shrink-0",
                      aktif ? "text-primary" : "text-muted-foreground"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "absolute top-0 z-[70] hidden group-hover/sub:block group-focus-within/sub:block",
                    flyout === "left" ? "right-full pr-1" : "left-full pl-1"
                  )}
                >
                  <DropdownPanel items={item.children} flyout={flyout} />
                </div>
              </>
            ) : (
              <Link
                href={item.href}
                aria-current={aktif ? "page" : undefined}
                className={cn(itemClass, aktif && itemAktifClass)}
              >
                {item.title}
              </Link>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export function DesktopNav() {
  const pathname = usePathname()

  return (
    <nav className="hidden lg:block border-t border-border">
      <ul className="mx-auto max-w-6xl px-4 flex items-stretch">
        {menuItems.map((item, index) => {
          const alignRight = index >= menuItems.length - 2
          const aktif = isItemActive(item, pathname)
          if (!item.children) {
            return (
              <li key={item.title}>
                <Link
                  href={item.href}
                  aria-current={aktif ? "page" : undefined}
                  className={cn(topClass, aktif ? topAktifClass : topIdleClass)}
                >
                  {item.title}
                </Link>
              </li>
            )
          }

          return (
            <li key={item.title} className="relative group">
              <button
                type="button"
                aria-haspopup="true"
                aria-current={aktif ? "true" : undefined}
                className={cn(
                  topClass,
                  "gap-1",
                  aktif ? topAktifClass : topIdleClass
                )}
              >
                {item.title}
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              <div
                className={cn(
                  "absolute top-[calc(100%-1px)] z-[60] hidden group-hover:block group-focus-within:block",
                  alignRight ? "right-0" : "left-0"
                )}
              >
                <DropdownPanel
                  items={item.children}
                  align={alignRight ? "right" : "left"}
                  flyout={alignRight ? "left" : "right"}
                />
              </div>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function MobileBranch({ items, onNavigate, depth = 0 }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(() => activeBranchTitle(items, pathname))

  return (
    <ul className={depth === 0 ? "flex flex-col" : "flex flex-col border-l border-border ml-3"}>
      {items.map((item) => {
        const aktif = isItemActive(item, pathname)
        if (!item.children) {
          return (
            <li key={item.title}>
              <Link
                href={item.href}
                aria-current={aktif ? "page" : undefined}
                className={cn(
                  "block px-3 py-2 text-sm",
                  aktif ? itemAktifClass : "text-foreground/90"
                )}
                onClick={onNavigate}
              >
                {item.title}
              </Link>
            </li>
          )
        }

        const isOpen = open === item.title
        return (
          <li key={item.title}>
            <button
              type="button"
              className={cn(
                "flex w-full items-center justify-between px-3 py-2 text-sm",
                aktif ? "font-medium text-primary" : "text-foreground"
              )}
              aria-expanded={isOpen}
              aria-current={aktif ? "true" : undefined}
              onClick={() => setOpen(isOpen ? null : item.title)}
            >
              {item.title}
              <ChevronDown
                className={cn(
                  "h-4 w-4 text-muted-foreground transition-transform",
                  isOpen && "rotate-180"
                )}
              />
            </button>
            {isOpen && (
              <MobileBranch
                items={item.children}
                onNavigate={onNavigate}
                depth={depth + 1}
              />
            )}
          </li>
        )
      })}
    </ul>
  )
}

export function MobileNav({ onNavigate }) {
  return (
    <nav className="lg:hidden border-t border-border py-2 pb-3">
      <MobileBranch items={menuItems} onNavigate={onNavigate} />
    </nav>
  )
}
