"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ActionBadge, ActionType } from "@/app/dashboard/components/badges"
import { Search, Download, Calendar } from "lucide-react"
import { permitActivities, ApplicationActivity } from "../mock-activity-data"

interface ActivityTabProps {
  permitId: string
}

export function ActivityTab({ permitId }: ActivityTabProps) {
  const activities = permitActivities[permitId] || []
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState<string>("all")

  // Format timestamp
  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInMs = now.getTime() - date.getTime()
    const diffInHours = diffInMs / (1000 * 60 * 60)
    const diffInDays = diffInHours / 24

    // If less than 24 hours, show relative time
    if (diffInHours < 24) {
      const hours = Math.floor(diffInHours)
      if (hours === 0) {
        const minutes = Math.floor(diffInMs / (1000 * 60))
        return `${minutes} minute${minutes !== 1 ? "s" : ""} ago`
      }
      return `${hours} hour${hours !== 1 ? "s" : ""} ago`
    }

    // If less than 7 days, show days ago
    if (diffInDays < 7) {
      const days = Math.floor(diffInDays)
      return `${days} day${days !== 1 ? "s" : ""} ago`
    }

    // Otherwise show date
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
    })
  }

  // Filter activities
  const filteredActivities = activities.filter((activity) => {
    const matchesSearch =
      activity.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      activity.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesFilter = filterType === "all" || activity.type === filterType

    return matchesSearch && matchesFilter
  })

  // Get activity icon background color
  const getActivityColor = (type: ActionType) => {
    switch (type) {
      case "created":
        return "bg-slate-100 text-slate-600"
      case "updated":
        return "bg-blue-100 text-blue-600"
      case "deleted":
        return "bg-red-100 text-red-600"
      case "uploaded":
        return "bg-purple-100 text-purple-600"
      case "submitted":
        return "bg-indigo-100 text-indigo-600"
      case "approved":
        return "bg-emerald-100 text-emerald-600"
      default:
        return "bg-slate-100 text-slate-600"
    }
  }

  // Get icon component based on type
  const getActivityIcon = (type: ActionType) => {
    const iconMap: Record<ActionType, string> = {
      created: "➕",
      updated: "✏️",
      deleted: "🗑️",
      uploaded: "📤",
      submitted: "📨",
      approved: "✅",
    }
    return iconMap[type] || "•"
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white border border-slate-200 rounded-lg p-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search activities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* Filter by Type */}
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Activities</SelectItem>
              <SelectItem value="created">Created</SelectItem>
              <SelectItem value="updated">Updated</SelectItem>
              <SelectItem value="uploaded">Uploaded</SelectItem>
              <SelectItem value="submitted">Submitted</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="deleted">Deleted</SelectItem>
            </SelectContent>
          </Select>

          {/* Export */}
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="bg-white border border-slate-200 rounded-lg">
        {filteredActivities.length === 0 ? (
          <div className="p-12 text-center">
            <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-900 mb-1">No activities found</p>
            <p className="text-xs text-slate-500">
              {searchQuery || filterType !== "all"
                ? "Try adjusting your filters"
                : "Activity history will appear here"}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {filteredActivities.map((activity, index) => (
              <div
                key={activity.id}
                className="p-5 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-start gap-4">
                  {/* Activity Icon */}
                  <div
                    className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg ${getActivityColor(
                      activity.type
                    )}`}
                  >
                    {getActivityIcon(activity.type)}
                  </div>

                  {/* Activity Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-1">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-slate-900">
                          {activity.title}
                        </h3>
                        <p className="text-sm text-slate-600 mt-0.5">
                          {activity.description}
                        </p>
                      </div>
                      <ActionBadge action={activity.type} size="sm" />
                    </div>

                    {/* Metadata */}
                    {activity.metadata && (
                      <div className="mt-2 p-3 bg-slate-50 rounded-lg">
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          {Object.entries(activity.metadata).map(([key, value]) => (
                            <div key={key}>
                              <span className="text-slate-500">
                                {key.charAt(0).toUpperCase() +
                                  key.slice(1).replace(/([A-Z])/g, " $1")}
                                :
                              </span>{" "}
                              <span className="text-slate-900 font-medium">{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Footer */}
                    <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                      {activity.user && (
                        <>
                          <span>{activity.user}</span>
                          <span>•</span>
                        </>
                      )}
                      <span>{formatTimestamp(activity.timestamp)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Statistics */}
      {activities.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-lg p-6">
          <h3 className="text-sm font-semibold text-slate-900 mb-4">Activity Summary</h3>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {(
              ["created", "updated", "uploaded", "submitted", "approved", "deleted"] as ActionType[]
            ).map((type) => {
              const count = activities.filter((a) => a.type === type).length
              return (
                <div key={type} className="text-center">
                  <p className="text-2xl font-bold text-slate-900">{count}</p>
                  <p className="text-xs text-slate-500 capitalize mt-1">{type}</p>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
