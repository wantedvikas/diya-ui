import type { Metadata, Viewport } from "next"
import { Geist_Mono, Hanken_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"

import "./globals.css"
import { Header } from "@/site/header"
import { count, repo } from "@/site/nav"

const sans = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-hanken" })
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-code" })

const site = process.env.REGISTRY_URL ?? "https://diya-ui.vercel.app"
const description = `${count} React components for shadcn/ui. Light and dark, free and open source.`

export const metadata: Metadata = {
  metadataBase: new URL(`${site}/`),
  title: { default: "Diya UI: React components for shadcn/ui", template: "%s · Diya UI" },
  description,
  openGraph: { title: "Diya UI", description, images: [`${site}/og.png`], type: "website" },
  twitter: { card: "summary_large_image", creator: "@vikasfrontend" },
}
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#E9E8E5" }, { media: "(prefers-color-scheme: dark)", color: "#181716" }] }

// Before the first paint, so the page never flashes in the wrong mode.
const mode = `document.documentElement.classList.toggle("dark",(localStorage.theme||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"))==="dark")`

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: mode }} />
        <a href="#main" className="sr-only z-50 rounded-lg bg-background px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <Header />
        {children}
        <footer className="mt-24 border-t">
          <div className="mx-auto flex max-w-[1320px] flex-wrap justify-between gap-4 px-6 py-8 text-sm text-muted-foreground">
            <p>Diya UI is MIT licensed. Built by Vikas Ghodke.</p>
            <p className="flex gap-6 [&>a:hover]:text-foreground">
              <a href={repo}>GitHub</a>
              <a href="https://x.com/vikasfrontend">X</a>
            </p>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  )
}
