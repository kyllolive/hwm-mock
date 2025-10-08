"use client"

import { Activity } from "../mock-data"

interface RecentActivityProps {
  activities: Activity[]
}

export function RecentActivity({ activities }: RecentActivityProps) {
  const getActivityIcon = (type: "success" | "info" | "warning") => {
    if (type === "success") {
      return (
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      )
    }
    if (type === "info") {
      return (
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      )
    }
    return (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    )
  }

  const getActivityColor = (type: "success" | "info" | "warning") => {
    if (type === "success") return "bg-emerald-50 text-emerald-600"
    if (type === "info") return "bg-blue-50 text-blue-600"
    return "bg-amber-50 text-amber-600"
  }

  const getStatusColor = (status: string) => {
    if (status === "Approved") return "bg-emerald-50 text-emerald-600 border-emerald-200"
    if (status === "In Review") return "bg-blue-50 text-blue-600 border-blue-200"
    if (status === "Due Soon") return "bg-amber-50 text-amber-600 border-amber-200"
    return "bg-slate-50 text-slate-600 border-slate-200"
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
        {activities.slice(0, 4).map((activity, index) => (
          <div
            key={index}
            className="group relative bg-white border border-slate-200 rounded-lg p-3 hover:shadow-sm transition-all duration-200 cursor-pointer"
          >
            <div className="flex items-start gap-2.5">
              {/* Activity Icon Badge */}
              <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center ${getActivityColor(activity.type)}`}>
                {getActivityIcon(activity.type)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                {/* Title and Status */}
                <div className="flex items-center gap-1.5 mb-0.5">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {activity.title}
                  </h3>
                  {activity.status && (
                    <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium border ${getStatusColor(activity.status)}`}>
                      {activity.status}
                    </span>
                  )}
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
        ))}
      </div>
    </div>
  )
}