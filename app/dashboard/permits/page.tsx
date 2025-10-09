"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Search, FileText } from "lucide-react"
import { allPermits } from "./mock-data"
import { PermitItem } from "./components/permit-item"

type FilterType = "all" | "attention" | "approved" | "review" | "draft"

export default function PermitsPage() {
  const [filter, setFilter] = useState<FilterType>("all")
  const [searchQuery, setSearchQuery] = useState("")

  // Filter permits
  const filteredPermits = allPermits.filter((permit) => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      const matchesSearch =
        permit.permitName.toLowerCase().includes(query) ||
        permit.projectName.toLowerCase().includes(query) ||
        permit.permitType.toLowerCase().includes(query) ||
        permit.certificateNumber?.toLowerCase().includes(query)

      if (!matchesSearch) return false
    }

    // Status filter
    if (filter === "all") return true
    if (filter === "attention") return permit.requiresAction === true
    if (filter === "approved") return permit.status === "approved"
    if (filter === "review") return permit.status === "under review"
    if (filter === "draft") return permit.status === "draft"

    return true
  })

  // Count by filter type
  const counts = {
    all: allPermits.length,
    attention: allPermits.filter((p) => p.requiresAction).length,
    approved: allPermits.filter((p) => p.status === "approved").length,
    review: allPermits.filter((p) => p.status === "under review").length,
    draft: allPermits.filter((p) => p.status === "draft").length,
  }

  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-slate-900">Permits</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage and track all environmental permits across your projects
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search permits..."
              className="pl-9 h-9 bg-white border-slate-200"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-1">
            <button
              className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                filter === "all"
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
              onClick={() => setFilter("all")}
            >
              All
              <span className="ml-1.5 text-[10px] opacity-60">{counts.all}</span>
            </button>
            <button
              className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                filter === "attention"
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
              onClick={() => setFilter("attention")}
            >
              Attention
              <span className="ml-1.5 text-[10px] opacity-60">{counts.attention}</span>
            </button>
            <button
              className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                filter === "approved"
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
              onClick={() => setFilter("approved")}
            >
              Approved
              <span className="ml-1.5 text-[10px] opacity-60">{counts.approved}</span>
            </button>
            <button
              className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                filter === "review"
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
              onClick={() => setFilter("review")}
            >
              Review
              <span className="ml-1.5 text-[10px] opacity-60">{counts.review}</span>
            </button>
            <button
              className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                filter === "draft"
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
              onClick={() => setFilter("draft")}
            >
              Draft
              <span className="ml-1.5 text-[10px] opacity-60">{counts.draft}</span>
            </button>
          </div>
        </div>

        {/* Permits List */}
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          {filteredPermits.length === 0 ? (
            <div className="text-center py-16">
              <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-sm text-slate-500">No permits found</p>
              <p className="text-xs text-slate-400 mt-1">Try adjusting your search or filter</p>
            </div>
          ) : (
            filteredPermits.map((permit) => <PermitItem key={permit.id} permit={permit} />)
          )}
        </div>
      </div>
    </div>
  )
}
