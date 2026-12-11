"use client"

import { Suspense, useEffect } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Toaster, toast } from "react-hot-toast"

const PESAN = {
  tersimpan: "Data berhasil disimpan.",
  dihapus: "Data dihapus.",
  draf: "Berita disimpan sebagai draf.",
  terbit: "Berita diterbitkan.",
}

function ToastDariQuery() {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const kode = params.get("pesan")
    if (!kode) return
    const teks = PESAN[kode] || kode
    if (kode === "gagal") toast.error(teks)
    else toast.success(teks)
    const sisa = new URLSearchParams(params.toString())
    sisa.delete("pesan")
    const qs = sisa.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }, [params, pathname, router])

  return null
}

export function AppToaster() {
  return (
    <>
      <Toaster
        position="top-center"
        containerStyle={{ zIndex: 10000 }}
        toastOptions={{
          duration: 4000,
          style: {
            borderRadius: 0,
            border: "1px solid var(--border)",
            background: "var(--background)",
            color: "var(--foreground)",
            boxShadow: "0 1px 3px hsl(0 0% 0% / 0.17)",
            fontSize: "0.875rem",
            maxWidth: "24rem",
          },
          success: {
            iconTheme: {
              primary: "var(--primary)",
              secondary: "var(--primary-foreground)",
            },
          },
          error: {
            iconTheme: {
              primary: "var(--destructive)",
              secondary: "var(--destructive-foreground)",
            },
          },
        }}
      />
      <Suspense fallback={null}>
        <ToastDariQuery />
      </Suspense>
    </>
  )
}
