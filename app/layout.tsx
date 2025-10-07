import type { Viewport } from "next"
import { Geist } from "next/font/google"
import { Providers } from "@/context"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  preload: true,
})

export const viewport: Viewport = {
  maximumScale: 1, // Disable auto-zoom on mobile Safari
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.className} antialiased max-w-screen min-h-svh bg-slate-1 text-slate-12`}
      >
        <Providers defaultTheme="system" forcedTheme={null}>
          {children}
        </Providers>
      </body>
    </html>
  )
}

export const metadata = {
  generator: "v0.app",
}
