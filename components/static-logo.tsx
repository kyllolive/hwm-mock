"use client"

import clsx from "clsx"

export function StaticLogo() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Text-based logo that works with both light and dark themes */}
      <div className="flex flex-col items-center">
        <div className="text-4xl font-bold text-gray-12 tracking-tight">EnvAI</div>
        <div className="text-xs text-gray-10 mt-1">Your environmental co-pilot.</div>
      </div>
    </div>
  )
}
