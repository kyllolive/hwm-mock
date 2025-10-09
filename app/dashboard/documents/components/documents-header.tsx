"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

type FilterType = "all" | "certificate" | "application" | "report" | "technical" | "assessment" | "draft"

export function DocumentsHeader() {
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState<FilterType>("all")

  // Document counts by type (in real app, calculate from data)
  const counts = {
    all: 47,
    certificate: 12,
    application: 8,
    report: 15,
    technical: 6,
    assessment: 4,
    draft: 2,
  }

  return (
    <div className="mb-4">
      {/* Search & Type Filter */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search documents..."
            className="pl-9 h-9 bg-white border-slate-200"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Type Filter Tabs */}
        <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-1">
          <button
            className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
              typeFilter === "all"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
            onClick={() => setTypeFilter("all")}
          >
            All
            <span className="ml-1.5 text-[10px] opacity-60">{counts.all}</span>
          </button>
          <button
            className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
              typeFilter === "certificate"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
            onClick={() => setTypeFilter("certificate")}
          >
            Certificates
            <span className="ml-1.5 text-[10px] opacity-60">{counts.certificate}</span>
          </button>
          <button
            className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
              typeFilter === "report"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
            onClick={() => setTypeFilter("report")}
          >
            Reports
            <span className="ml-1.5 text-[10px] opacity-60">{counts.report}</span>
          </button>
          <button
            className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
              typeFilter === "technical"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
            onClick={() => setTypeFilter("technical")}
          >
            Technical
            <span className="ml-1.5 text-[10px] opacity-60">{counts.technical}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
