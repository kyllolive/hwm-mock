"use client"

import { Activity } from "../mock-data"
import { ActionBadge } from "./badges"
import type { ActionType } from "./badges"
import { IconCircleCheck, IconEdit, IconUpload, IconSend } from "@tabler/icons-react"

interface RecentActivityProps {
  activities: Activity[]
}

export function RecentActivity({ activities }: RecentActivityProps) {
  const getActivityIcon = (action: ActionType) => {
    if (action === "approved") return IconCircleCheck
    if (action === "uploaded") return IconUpload
    if (action === "submitted") return IconSend
    if (action === "updated") return IconEdit
    return IconCircleCheck
  }

  const getAvatarColor = (initials: string) => {
    // Generate consistent colors based on initials
    const colors = [
      "bg-blue-500",
      "bg-purple-500",
      "bg-pink-500",
      "bg-emerald-500",
      "bg-amber-500",
    ]
    const index = initials.charCodeAt(0) % colors.length
    return colors[index]
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold text-slate-900">Recent Activity</h2>
        <button className="text-sm text-slate-500 hover:text-slate-700 transition-colors">
          View all
        </button>
      </div>

      <div className="space-y-1.5">
        {activities.slice(0, 4).map((activity, index) => {
          const Icon = getActivityIcon(activity.action as ActionType)

          return (
            <div
              key={index}
              className="group relative bg-white border border-slate-200 rounded-lg p-3 hover:shadow-sm transition-all duration-200 cursor-pointer"
            >
              <div className="flex items-start gap-2.5">
                {/* Activity Icon Badge */}
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                  <Icon size={14} stroke={2} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  {/* Title and Action */}
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {activity.title}
                    </h3>
                    <ActionBadge action={activity.action as ActionType} size="sm" />
                  </div>

                  {/* Description */}
                  {activity.description && (
                    <p className="text-xs text-slate-600 mb-1.5 leading-tight">
                      {activity.description}
                    </p>
                  )}

                  {/* User and Timestamp */}
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                    {/* User Avatar */}
                    <div className={`flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-white ${getAvatarColor(activity.userInitials)}`}>
                      <span className="text-[8px] font-semibold">
                        {activity.userInitials}
                      </span>
                    </div>
                    <span>{activity.user}</span>
                    <span>•</span>
                    <span>{activity.timestamp}</span>
                  </div>
                </div>

                {/* Three-dot menu */}
                <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-slate-100 rounded">
                  <svg className="w-4 h-4 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                  </svg>
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}