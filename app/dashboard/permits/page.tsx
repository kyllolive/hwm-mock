"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Input } from "@/components/ui/input"
import { Search, SlidersHorizontal } from "lucide-react"
import {
  allPermits,
} from "./mock-data"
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
    attention: allPermits.filter(p => p.requiresAction).length,
    approved: allPermits.filter(p => p.status === "approved").length,
    review: allPermits.filter(p => p.status === "under review").length,
    draft: allPermits.filter(p => p.status === "draft").length,
  }

  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="max-w-5xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Permits</h1>
          <p className="text-sm text-slate-500 mt-1">
            {filteredPermits.length} {filteredPermits.length === 1 ? 'permit' : 'permits'}
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search permits, projects, or certificate numbers..."
            className="pl-9 bg-white border-slate-200 focus:border-slate-300"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Filter Buttons */}
        <ButtonGroup>
          <Button
            variant={filter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("all")}
          >
            All ({counts.all})
          </Button>
          <Button
            variant={filter === "attention" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("attention")}
          >
            Needs Attention ({counts.attention})
          </Button>
          <Button
            variant={filter === "approved" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("approved")}
          >
            Approved ({counts.approved})
          </Button>
          <Button
            variant={filter === "review" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("review")}
          >
            In Review ({counts.review})
          </Button>
          <Button
            variant={filter === "draft" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("draft")}
          >
            Draft ({counts.draft})
          </Button>
        </ButtonGroup>

        {/* Permits List */}
        <div className="space-y-2">
          {filteredPermits.length === 0 ? (
            <div className="text-center py-12">
              <SlidersHorizontal className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-sm text-slate-500">No permits found</p>
            </div>
          ) : (
            filteredPermits.map((permit) => (
              <PermitItem key={permit.id} permit={permit} />
            ))
          )}
        </div>
      </div>
    </div>
  )
}
