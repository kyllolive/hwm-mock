"use client"

import { Permit } from "../mock-data"
import { MoreHorizontal } from "lucide-react"
import { IconCalendar, IconClock } from "@tabler/icons-react"
import { StatusBadge, ApplicationBadge } from "./badges"
import type { ApplicationStatus, ApplicationType } from "./badges"

interface PermitsTableProps {
  permits: Permit[]
}

export function PermitsTable({ permits }: PermitsTableProps) {
  const getDaysLeftStyle = (daysLeft: number | null) => {
    if (daysLeft === null) return "text-slate-500"
    if (daysLeft <= 7) return "text-red-600 font-semibold"
    if (daysLeft <= 30) return "text-amber-600 font-medium"
    return "text-slate-600"
  }

  return (
    <div className="space-y-2">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold text-slate-900">Permits Overview</h2>
        <button className="text-sm text-slate-500 hover:text-slate-700 transition-colors">
          View all
        </button>
      </div>

      {/* Permits List */}
      <div className="space-y-1.5">
        {permits.map((permit, index) => {
          const permitType = permit.type.toLowerCase().replace(" ", "") as ApplicationType

          return (
            <div
              key={index}
              className="group relative bg-white border border-slate-200 rounded-lg p-3 hover:shadow-sm transition-all duration-200 cursor-pointer"
            >
              <div className="flex items-start gap-2.5">
                {/* Permit Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <ApplicationBadge type={permitType} size="md" />
                    <StatusBadge status={permit.status as ApplicationStatus} size="sm" />
                  </div>

                  {/* Metadata */}
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    {permit.validUntil && (
                      <div className="flex items-center gap-1">
                        <IconCalendar size={12} stroke={2} />
                        <span>Valid until {permit.validUntil}</span>
                      </div>
                    )}
                    {permit.daysLeft !== null && (
                      <>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <IconClock size={12} stroke={2} />
                          <span className={getDaysLeftStyle(permit.daysLeft)}>
                            {permit.daysLeft === 0
                              ? "Expires today"
                              : permit.daysLeft === 1
                              ? "1 day"
                              : `${permit.daysLeft} days`
                            }
                          </span>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Progress Bar for Pending Status */}
                  {permit.status === "pending" && (
                    <div className="mt-1.5">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-amber-500 rounded-full" style={{ width: "60%" }} />
                        </div>
                        <span className="text-[10px] text-slate-500">60%</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Three-dot menu */}
                <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-slate-100 rounded">
                  <MoreHorizontal className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}