"use client"

import clsx from "clsx"

export function StaticLogo() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Text-based logo that works with both light and dark themes */}
      <div className="flex flex-col items-center">
        <div className="text-3xl font-bold text-gray-12 tracking-tight">
          LOGO
        </div>
        <div className="text-xs text-gray-10 mt-1">
          Your Brand
        </div>
      </div>

      {/* Alternative: SVG logo that adapts to theme */}
      {/* Uncomment below to use SVG instead of text */}
      {/*
      <svg
        width="120"
        height="40"
        viewBox="0 0 120 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        <rect
          x="10"
          y="10"
          width="20"
          height="20"
          rx="4"
          className="fill-gray-12"
        />
        <text
          x="40"
          y="25"
          className="fill-gray-12 text-lg font-semibold"
        >
          LOGO
        </text>
      </svg>
      */}
    </div>
  )
}

// Alternative version with image placeholders
export function StaticLogoWithImage() {
  return (
    <>
      {/* Dark mode logo */}
      <div className="hidden dark:block">
        <img
          src="/logo-dark.png"
          alt="Logo"
          className="w-full h-auto"
          onError={(e) => {
            // Fallback to text if image not found
            const target = e.target as HTMLImageElement
            target.style.display = 'none'
            const fallback = document.createElement('div')
            fallback.className = 'text-2xl font-bold text-gray-12'
            fallback.textContent = 'LOGO'
            target.parentElement?.appendChild(fallback)
          }}
        />
      </div>

      {/* Light mode logo */}
      <div className="dark:hidden">
        <img
          src="/logo-light.png"
          alt="Logo"
          className="w-full h-auto"
          onError={(e) => {
            // Fallback to text if image not found
            const target = e.target as HTMLImageElement
            target.style.display = 'none'
            const fallback = document.createElement('div')
            fallback.className = 'text-2xl font-bold text-gray-12'
            fallback.textContent = 'LOGO'
            target.parentElement?.appendChild(fallback)
          }}
        />
      </div>
    </>
  )
}