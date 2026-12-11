"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, PanelLeft, PanelLeftClose, X } from "lucide-react"
import { AksiTooltip, AksiTooltipProvider } from "@/components/admin/aksi-tooltip"
import { adminMenu } from "@/components/admin/admin-menu"
import { ThemeToggle } from "@/components/front/theme-toggle"
import { cn } from "@/lib/utils"

const KUNCI_SIDEBAR = "dinkes-admin-sidebar"

function isAktif(href, pathname) {
  if (href === "/admin") return pathname === "/admin"
  return pathname === href || pathname.startsWith(`${href}/`)
}

function judulHalaman(pathname) {
  const exact = adminMenu.find((item) => item.href === pathname)
  if (exact) return exact.title
  const induk = adminMenu.find(
    (item) => item.href !== "/admin" && pathname.startsWith(`${item.href}/`)
  )
  return induk?.title ?? "Admin"
}

export function AdminShell({ children }) {
  const pathname = usePathname()
  const [buka, setBuka] = useState(false)
  const [lebar, setLebar] = useState(true)
  const judul = judulHalaman(pathname)

  useEffect(() => {
    try {
      if (localStorage.getItem(KUNCI_SIDEBAR) === "sempit") setLebar(false)
    } catch {
      /* abaikan kuota / mode privat */
    }
  }, [])

  const gantiLebar = () => {
    setLebar((nilai) => {
      const berikutnya = !nilai
      try {
        localStorage.setItem(KUNCI_SIDEBAR, berikutnya ? "lebar" : "sempit")
      } catch {
        /* abaikan kuota / mode privat */
      }
      return berikutnya
    })
  }

  return (
    <AksiTooltipProvider>
      <div className="flex h-dvh max-h-dvh flex-1 overflow-hidden bg-muted">
        {buka && (
          <button
            type="button"
            aria-label="Tutup menu"
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            onClick={() => setBuka(false)}
          />
        )}

        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 flex h-dvh shrink-0 flex-col border-r border-border bg-background transition-[width] duration-200 lg:static lg:z-auto",
            buka ? "flex" : "hidden lg:flex",
            lebar ? "w-60" : "w-60 lg:w-14"
          )}
        >
          <div
            className={cn(
              "flex h-14 shrink-0 items-center gap-2.5 border-b border-border",
              lebar ? "px-4" : "justify-center px-2 lg:px-0"
            )}
          >
            <img src="/logo.png" alt="" className="h-8 w-8 shrink-0 object-contain" />
            <div className={cn("min-w-0", !lebar && "lg:hidden")}>
              <p className="font-serif text-sm leading-tight text-foreground">
                Admin Dinkes
              </p>
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Boven Digoel
              </p>
            </div>
          </div>
          <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain py-2">
            {adminMenu.map((item) => {
              const aktif = isAktif(item.href, pathname)
              const Ikon = item.ikon
              const tautan = (
                <Link
                  href={item.href}
                  aria-current={aktif ? "page" : undefined}
                  aria-label={item.title}
                  onClick={() => setBuka(false)}
                  className={cn(
                    "flex w-full items-center gap-2.5 border-l-2 py-2 text-sm transition-colors",
                    lebar ? "px-4" : "px-4 lg:justify-center lg:px-0",
                    aktif
                      ? "border-primary bg-primary/15 font-medium text-foreground"
                      : "border-transparent text-foreground/75 hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Ikon className="h-4 w-4 shrink-0" />
                  <span className={cn("truncate", !lebar && "lg:hidden")}>
                    {item.title}
                  </span>
                </Link>
              )

              if (lebar) {
                return <div key={item.href}>{tautan}</div>
              }

              return (
                <AksiTooltip
                  key={item.href}
                  teks={item.title}
                  side="right"
                  className="flex w-full lg:justify-center"
                >
                  {tautan}
                </AksiTooltip>
              )
            })}
          </nav>
          <p
            className={cn(
              "shrink-0 border-t border-border px-4 py-3 text-[11px] leading-relaxed text-muted-foreground",
              !lebar && "lg:hidden"
            )}
          >
            Autentikasi Clerk belum aktif. Dasbor terbuka untuk pengembangan.
          </p>
          <button
            type="button"
            onClick={gantiLebar}
            aria-expanded={lebar}
            aria-label={lebar ? "Ciutkan menu" : "Bentangkan menu"}
            className={cn(
              "hidden h-12 shrink-0 items-center gap-2 border-t border-border text-sm text-foreground hover:bg-muted lg:flex",
              lebar ? "px-4" : "justify-center px-0"
            )}
          >
            {lebar ? (
              <PanelLeftClose className="h-4 w-4 shrink-0" />
            ) : (
              <PanelLeft className="h-4 w-4 shrink-0" />
            )}
            <span className={cn(!lebar && "lg:hidden")}>
              {lebar ? "Ciutkan menu" : "Bentangkan menu"}
            </span>
          </button>
        </aside>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
          <header className="z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-background px-4">
            <div className="flex min-w-0 items-center gap-2">
              <button
                type="button"
                className="inline-flex size-8 items-center justify-center text-foreground hover:bg-muted lg:hidden"
                aria-label={buka ? "Tutup menu" : "Buka menu"}
                onClick={() => setBuka((nilai) => !nilai)}
              >
                {buka ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
              <button
                type="button"
                className="hidden size-8 items-center justify-center text-foreground hover:bg-muted lg:inline-flex"
                aria-label={lebar ? "Ciutkan menu" : "Bentangkan menu"}
                onClick={gantiLebar}
              >
                {lebar ? (
                  <PanelLeftClose className="h-4 w-4" />
                ) : (
                  <PanelLeft className="h-4 w-4" />
                )}
              </button>
              <h1 className="truncate font-serif text-lg text-foreground">{judul}</h1>
            </div>
            <div className="flex items-center gap-1">
              <ThemeToggle />
              <Link
                href="/"
                className="inline-flex h-8 items-center border border-border px-2.5 text-sm text-foreground hover:bg-muted"
              >
                Lihat situs
              </Link>
            </div>
          </header>
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-5 md:p-8">
            {children}
          </div>
        </div>
      </div>
    </AksiTooltipProvider>
  )
}
