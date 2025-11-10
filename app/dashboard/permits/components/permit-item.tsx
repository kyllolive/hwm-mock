"use client"

import Link from "next/link"
import { MoreHorizontal } from "lucide-react"
import { PermitItem as PermitData } from "../mock-data"
import { StatusBadge, ApplicationBadge } from "@/app/dashboard/components/badges"
import type { ApplicationStatus, ApplicationType } from "@/app/dashboard/components/badges"

interface PermitItemProps {
  permit: PermitData
}

export function PermitItem({ permit }: PermitItemProps) {
  // Format relative time (like "2d ago")
  const getRelativeTime = (dateString?: string) => {
    if (!dateString) return null
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    const diffMinutes = Math.floor(diffMs / (1000 * 60))

    if (diffMinutes < 60) return `${diffMinutes}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    return `${diffDays}d ago`
  }

  // Get the most recent activity timestamp
  const getActivityTime = () => {
    if (permit.lastUpdated) return getRelativeTime(permit.lastUpdated)
    if (permit.submittedDate) return getRelativeTime(permit.submittedDate)
    if (permit.approvedDate) return getRelativeTime(permit.approvedDate)
    return null
  }

  // Get status indicator dot color based on status
  const getStatusDotColor = () => {
    if (permit.requiresAction) return "bg-red-500"
    switch (permit.status) {
      case "approved":
      case "completed":
        return "bg-emerald-500"
      case "under review":
      case "submitted":
        return "bg-blue-500"
      case "pending":
        return "bg-amber-500"
      case "draft":
        return "bg-slate-300"
      default:
        return "bg-slate-300"
    }
  }

  // Get display status (with action labels if needed)
  const getDisplayStatus = (): ApplicationStatus => {
    if (permit.requiresAction) {
      // Map action types to appropriate status for badge display
      if (permit.actionType === "renew") return "expired"
      if (permit.actionType === "upload" || permit.actionType === "complete") return "failed"
    }
    return permit.status
  }

  // Get expiry info
  const getExpiryInfo = () => {
    if (!permit.daysUntilExpiry) return null
    const days = permit.daysUntilExpiry

    if (days <= 30) {
      return { text: `${days}d`, color: "text-red-600" }
    } else if (days <= 90) {
      return { text: `${days}d`, color: "text-amber-600" }
    }
    return null
  }

  const activityTime = getActivityTime()
  const expiryInfo = getExpiryInfo()
  const displayStatus = getDisplayStatus()

  // Map permit type to ApplicationType for badge
  const getPermitTypeForBadge = (): ApplicationType => {
    const typeMap: Record<string, ApplicationType> = {
      PTO: "PTO",
      DP: "DP",
      ECC: "ECC",
      "Hazwaste ID": "HWID",
      "PCO ID": "HWID", // Reuse hazwaste icon for PCO
      COC: "COC",
    }
    return typeMap[permit.permitType] || "ECC"
  }

  return (
    <Link href={`/dashboard/projects/${permit.projectId}`}>
      <div className="group flex items-center gap-3 px-4 py-2.5 border-b border-slate-200 hover:bg-slate-50/50 transition-colors">
        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <ApplicationBadge type={getPermitTypeForBadge()} size="sm" />
            <span className="text-xs text-slate-500 truncate">{permit.projectName}</span>
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <StatusBadge status={displayStatus} size="sm" />
            {permit.certificateNumber && (
              <span className="text-[11px] font-mono text-slate-500">
                {permit.certificateNumber}
              </span>
            )}
          </div>
        </div>

        {/* Right Side - Time & Actions */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {expiryInfo && (
            <div className="flex items-center gap-1">
              <span className={`text-xs font-medium ${expiryInfo.color}`}>{expiryInfo.text}</span>
            </div>
          )}
          {activityTime && (
            <span className="text-xs text-slate-400 min-w-[50px] text-right">{activityTime}</span>
          )}
          <button
            className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-200 rounded transition-opacity"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
            }}
          >
            <MoreHorizontal className="w-4 h-4 text-slate-500" />
          </button>
        </div>
      </div>
    </Link>
  )
}
