"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function UpgradeCard() {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100 p-4">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h3 className="text-sm font-medium text-slate-900">Upgrade to Business</h3>
          <p className="text-xs text-slate-600 mt-0.5">Let experts handle your permits</p>
        </div>
        <Button size="sm" className="h-7 text-xs bg-blue-600 hover:bg-blue-700">
          Upgrade
          <ArrowRight className="w-3 h-3 ml-1" />
        </Button>
      </div>
    </div>
  )
}