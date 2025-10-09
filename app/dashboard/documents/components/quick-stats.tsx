"use client"

import { Files, HardDrive, TrendingUp } from "lucide-react"

export function QuickStats() {
  const storagePercent = 28.5

  return (
    <div className="grid grid-cols-3 gap-3">
      {/* Total Files */}
      <div className="bg-white border border-slate-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
            <Files className="w-5 h-5 text-blue-600" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs text-slate-500">Total Files</div>
            <div className="text-xl font-semibold text-slate-900">47</div>
          </div>
        </div>
      </div>

      {/* Storage Used */}
      <div className="bg-white border border-slate-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center flex-shrink-0">
            <HardDrive className="w-5 h-5 text-purple-600" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs text-slate-500">Storage</div>
            <div className="text-sm font-semibold text-slate-900">285 MB</div>
          </div>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-purple-600 h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${storagePercent}%` }}
          />
        </div>
        <div className="mt-1 text-[10px] text-slate-400">28% of 1 GB used</div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white border border-slate-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs text-slate-500">This Month</div>
            <div className="text-xl font-semibold text-slate-900">12</div>
          </div>
        </div>
      </div>
    </div>
  )
}
