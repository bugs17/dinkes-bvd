"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { AksiTooltipProvider } from "@/components/admin/aksi-tooltip"
import { adminMenu } from "@/components/admin/admin-menu"
import { ThemeToggle } from "@/components/front/theme-toggle"
import { cn } from "@/lib/utils"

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
  const judul = judulHalaman(pathname)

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
            "fixed inset-y-0 left-0 z-50 flex h-dvh w-60 shrink-0 flex-col border-r border-border bg-background lg:static lg:z-auto",
            buka ? "flex" : "hidden lg:flex"
          )}
        >
          <div className="flex h-14 shrink-0 items-center gap-2 border-b border-border px-4">
            <img src="/logo.png" alt="" className="h-8 w-8 object-contain" />
            <div className="min-w-0">
              <p className="font-serif text-sm leading-tight text-foreground">
                Admin Dinkes
              </p>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                Boven Digoel
              </p>
            </div>
          </div>
          <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain py-2">
            {adminMenu.map((item) => {
              const aktif = isAktif(item.href, pathname)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={aktif ? "page" : undefined}
                  onClick={() => setBuka(false)}
                  className={cn(
                    "block px-4 py-2 text-sm",
                    aktif
                      ? "bg-primary/20 font-medium text-primary"
                      : "text-foreground/80 hover:bg-muted hover:text-foreground"
                  )}
                >
                  {item.title}
                </Link>
              )
            })}
          </nav>
          <p className="shrink-0 border-t border-border px-4 py-3 text-[11px] leading-relaxed text-muted-foreground">
            Autentikasi Clerk belum aktif. Dasbor terbuka untuk pengembangan.
          </p>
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
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4 md:p-6">
            {children}
          </div>
        </div>
      </div>
    </AksiTooltipProvider>
  )
}
