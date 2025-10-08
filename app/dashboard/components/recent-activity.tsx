"use client"

import { Activity } from "../mock-data"
import { CheckCircle2, Info, AlertTriangle, MoreHorizontal } from "lucide-react"

interface RecentActivityProps {
  activities: Activity[]
}

export function RecentActivity({ activities }: RecentActivityProps) {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case "success":
        return CheckCircle2
      case "warning":
        return AlertTriangle
      default:
        return Info
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case "success":
        return "text-emerald-600 bg-emerald-50"
      case "warning":
        return "text-amber-600 bg-amber-50"
      default:
        return "text-blue-600 bg-blue-50"
    }
  }

  const getInitials = (name?: string) => {
    if (!name) return "SY"
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium text-slate-700">Recent Activity</h2>
        <button className="text-xs text-slate-500 hover:text-slate-700 transition-colors">
          View all
        </button>
      </div>

      <div className="space-y-3">
        {activities.map((activity, index) => {
          const Icon = getActivityIcon(activity.type)
          const colorClass = getActivityColor(activity.type)

          return (
            <div
              key={index}
              className="group flex items-start gap-3 p-3 rounded-lg bg-white border border-slate-200 hover:shadow-sm transition-all"
            >
              {/* Icon */}
              <div
                className={`flex-shrink-0 w-7 h-7 rounded-full ${colorClass} flex items-center justify-center`}
              >
                <Icon className="w-3.5 h-3.5" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-900">{activity.description}</p>
                <div className="flex items-center gap-2 mt-1">
                  {activity.user && (
                    <>
                      <div className="flex items-center gap-1.5">
                        <div className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center">
                          <span className="text-[9px] font-medium text-slate-600">
                            {getInitials(activity.user)}
                          </span>
                        </div>
                        <span className="text-xs text-slate-500">
                          {activity.user}
                        </span>
                      </div>
                      <span className="text-slate-300">·</span>
                    </>
                  )}
                  <span className="text-xs text-slate-500">
                    {activity.timestamp}
                  </span>
                </div>
              </div>

              {/* Options (visible on hover) */}
              <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-slate-100 rounded">
                <MoreHorizontal className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}