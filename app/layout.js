import { Fraunces, Source_Sans_3, Source_Serif_4 } from "next/font/google"
import { AppToaster } from "@/components/toast/app-toaster"
import "./globals.css"

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
})

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
})

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
})

const themeInitScript = `(function(){try{if(localStorage.getItem("dinkes-theme")==="dark"){document.documentElement.classList.add("dark")}}catch(e){}})();`

export const metadata = {
  title: "Dinas Kesehatan Kabupaten Boven Digoel",
  description:
    "Portal resmi Dinas Kesehatan Kabupaten Boven Digoel — pelayanan puskesmas, rujukan, dan pengumuman dinas.",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${sourceSans.variable} ${sourceSerif.variable} ${fraunces.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <AppToaster />
      </body>
    </html>
  )
}
