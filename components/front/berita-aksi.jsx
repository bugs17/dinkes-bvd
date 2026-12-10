"use client"

import { useEffect, useState } from "react"
import { Check, Eye, Link as LinkIcon } from "lucide-react"

function IconFacebook({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H6v4h3v8h4v-8h3.2L17 11h-4V9c0-.6.4-1 1-1Z" />
    </svg>
  )
}

function IconWhatsapp({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12.04 2C6.5 2 2 6.37 2 11.76c0 1.72.46 3.4 1.34 4.88L2 22l5.5-1.43a10.2 10.2 0 0 0 4.54 1.09h.04c5.54 0 10.04-4.37 10.04-9.76C22.12 6.37 17.58 2 12.04 2Zm5.84 13.9c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.8-.11-.42-.13-.95-.3-1.64-.6-2.89-1.25-4.77-4.16-4.92-4.35-.14-.2-1.18-1.57-1.18-3 0-1.4.74-2.1 1-2.38.24-.26.53-.33.7-.33h.51c.16 0 .38-.06.6.46.24.54.8 1.86.87 2 .07.13.12.3.02.48-.1.2-.14.32-.28.5-.14.16-.3.37-.42.5-.14.14-.28.3-.12.56.16.28.7 1.16 1.5 1.88 1.04.93 1.9 1.22 2.18 1.36.26.13.42.11.58-.07.16-.18.68-.8.86-1.07.18-.28.36-.23.6-.14.24.1 1.54.73 1.8.86.26.14.44.2.5.3.07.13.07.73-.17 1.41Z" />
    </svg>
  )
}

function IconX({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M14.7 10.3 21.4 3h-1.6l-5.8 6.4L9.4 3H3.2l7 9.9L3.2 21h1.6l6.1-6.8L14.7 21h6.2l-6.2-10.7ZM11.7 13.3l-.7-1-5.7-8h2.5l4.6 6.5.7 1 6 8.4h-2.5l-4.9-6.9Z" />
    </svg>
  )
}

const tombol =
  "inline-flex h-8 items-center gap-1.5 border border-border bg-background px-2.5 text-xs text-foreground hover:bg-muted sm:text-sm"

export function BeritaAksi({ judul, kunjungan }) {
  const [url, setUrl] = useState("")
  const [tersalin, setTersalin] = useState(false)

  useEffect(() => {
    setUrl(window.location.href)
  }, [])

  const salinTautan = async () => {
    if (!url) return
    try {
      await navigator.clipboard.writeText(url)
      setTersalin(true)
      window.setTimeout(() => setTersalin(false), 1800)
    } catch {
      /* clipboard diblokir */
    }
  }

  const teksBagikan = `${judul} ${url}`.trim()
  const facebook = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
  const whatsapp = `https://api.whatsapp.com/send?text=${encodeURIComponent(teksBagikan)}`
  const twitter = `https://twitter.com/intent/tweet?text=${encodeURIComponent(judul)}&url=${encodeURIComponent(url)}`

  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      <span className="inline-flex h-8 items-center gap-1.5 border border-border bg-muted px-2.5 text-xs text-foreground sm:text-sm">
        <Eye className="h-3.5 w-3.5" />
        {kunjungan.toLocaleString("id-ID")} kunjungan
      </span>
      <button type="button" onClick={salinTautan} className={tombol}>
        {tersalin ? (
          <Check className="h-3.5 w-3.5" />
        ) : (
          <LinkIcon className="h-3.5 w-3.5" />
        )}
        {tersalin ? "Tersalin" : "Salin tautan"}
      </button>
      <a
        href={url ? facebook : undefined}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Bagikan ke Facebook"
        className={tombol}
      >
        <IconFacebook className="h-3.5 w-3.5" />
        Facebook
      </a>
      <a
        href={url ? whatsapp : undefined}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Bagikan ke WhatsApp"
        className={tombol}
      >
        <IconWhatsapp className="h-3.5 w-3.5" />
        WhatsApp
      </a>
      <a
        href={url ? twitter : undefined}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Bagikan ke X"
        className={tombol}
      >
        <IconX className="h-3.5 w-3.5" />
        X
      </a>
    </div>
  )
}
