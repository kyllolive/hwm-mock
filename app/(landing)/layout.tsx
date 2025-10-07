"use client"

import { PropsWithChildren } from "react"
import { MeshGradientComponent } from "@/components/mesh-gradient"
import { Header } from "../(landing)/components/header"

export default function LandingLayout({ children }: PropsWithChildren) {
  // Static configuration for landing pages
  const settings = {
    background: {
      colors: ["#ff6b6b", "#4ecdc4", "#45b7d1", "#96ceb4"],
      speed: 0.5,
    },
  }

  return (
    <>
      <MeshGradientComponent
        colors={settings.background.colors}
        speed={settings.background.speed}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 0,
          width: "100%",
          height: "100%",
        }}
      />
      <div className="max-w-screen-sm mx-auto w-full relative z-[1] flex flex-col min-h-screen">
        <div className="px-5 gap-8 flex flex-col flex-1 py-[12vh]">
          <Header />
          <main className="flex justify-center bg-slate-1 text-slate-12">{children}</main>
        </div>
      </div>
    </>
  )
}
