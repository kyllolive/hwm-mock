"use client"

import { DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

export function GetStartedModal() {
  const router = useRouter()
  const handleStartDocumentSet = () => {
    router.push("/onboarding")
  }

  return (
    <DialogContent className="max-w-lg">
      <button className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none">
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
        <span className="sr-only">Close</span>
      </button>

      <DialogHeader className="space-y-3">
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <span>Apo</span>
          <span className="text-slate-400">|</span>
          <span>v2.2.1</span>
        </div>
        <DialogTitle className="text-lg font-semibold text-slate-900">
          Free Plan - CMR / SMR
        </DialogTitle>
      </DialogHeader>

      <div className="space-y-6 py-4">
        <p className="text-sm text-slate-600 leading-relaxed">
          {/* This creates a Delaware corporation for your startup. The Delaware Division of
          Corporations typically takes 1-3 business days to process the filing. */}
          This creates a standard permit for your startup. DENR typically takes 3-5 days to process
          the filing.
        </p>

        <Button
          onClick={handleStartDocumentSet}
          className="w-full py-2 px-6 bg-blue-600 hover:bg-blue-700 text-white"
        >
          Start Document Set
        </Button>

        <button className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
          More Information
        </button>
      </div>
    </DialogContent>
  )
}
