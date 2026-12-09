<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Agent Workflow (WAJIB)

Aturan ini berlaku di **setiap** percakapan. Tidak ada pengecualian, termasuk “untuk verifikasi”, “sekali saja”, atau “biar cepat”.

## Jangan jalankan terminal

- Jangan memanggil Shell, terminal, `npm`, `npx`, `git`, `docker`, `curl`, atau perintah CLI apa pun.
- Jangan menginstal paket, menjalankan lint/build/dev, atau mengeksekusi skrip.
- Jika suatu langkah membutuhkan perintah terminal, **tulis perintahnya lengkap** di chat (satu blok, siap di-copy) lalu minta BUXX menjalankannya secara manual.
- Tunggu hasil dari BUXX sebelum mengasumsikan perintah itu berhasil.

Contoh:

```bash
npm run dev
```

Lalu tulis: “Jalankan perintah di atas di terminal Anda, lalu beri tahu hasilnya.”

## Jangan buka browser

- Jangan memakai Cursor Browser, Simple Browser, browser-in-tab, Computer Use, screenshot halaman, atau otomasi browser apa pun.
- Dev server **sudah** berjalan di browser terpisah milik BUXX. Jangan buka tab baru dan jangan navigasi ke `localhost`.
- Verifikasi UI: minta BUXX cek di browser-nya, atau andalkan deskripsi/screenshot yang BUXX kirim.
- Jangan panggil tool `browser_*`, `computer_*`, atau MCP browser/computer-use.

## Yang boleh

- Baca, cari, dan sunting file dengan tool file (Read, Write, StrReplace, Grep, Glob).
- Jelaskan perubahan, tentukan perintah yang perlu dijalankan, dan serahkan eksekusinya ke BUXX.

# Konteks Proyek

Situs publik **Dinas Kesehatan Kabupaten Boven Digoel** (`dinkes`). Frontend only; belum ada API, database, atau auth.

## Stack

- Next.js **16.2.10** (App Router), React **19**, JavaScript (bukan TypeScript)
- Tailwind CSS **v4** + PostCSS (`@tailwindcss/postcss`)
- shadcn/ui style **base-nova** (`tsx: false`, `rsc: true`), komponen di atas **@base-ui/react**
- Ikon: **lucide-react**
- Alias: `@/*` → root proyek (`jsconfig.json`)
- Docker: image Node 22, compose mem-publish **3032:3000**, `npm run start`

## Struktur

```
app/                  # App Router: layout.js, page.js, globals.css
components/front/     # UI halaman publik (navbar, hero, quicklinks)
components/ui/        # Primitive shadcn (button, dialog)
lib/utils.js          # cn() — clsx + tailwind-merge
public/               # aset statis
```

## Konvensi

- Komponen UI: fungsi bernama, named export (`export function Navbar`).
- Komponen interaktif: `"use client"` di baris pertama.
- Styling: utility Tailwind + token CSS dari `app/globals.css` (tema tweakcn). Warna utama hijau.
- Jangan ubah `components/ui/*` kecuali memang diminta; itu generated shadcn.
- Halaman beranda merender `Navbar` → `Hero` → `QuickLinks`.
- Salin UI baru dari pola di `components/front/`.
- Teks UI berbahasa Indonesia.

## Perintah (hanya untuk BUXX, jangan dijalankan agent)

```bash
npm run dev      # http://localhost:3000 — sudah berjalan di browser terpisah
npm run build
npm run start
npm run lint
```
