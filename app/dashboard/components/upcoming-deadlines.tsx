"use client"

import { Deadline } from "../mock-data"
import { Clock, AlertCircle, AlertTriangle, ChevronRight } from "lucide-react"

interface UpcomingDeadlinesProps {
  deadlines: Deadline[]
}

export function UpcomingDeadlines({ deadlines }: UpcomingDeadlinesProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-amber-500"
      case "low":
        return "bg-slate-400"
      default:
        return "bg-slate-400"
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high":
        return AlertCircle
      case "medium":
        return AlertTriangle
      default:
        return Clock
    }
  }

  const getUrgencyStyle = (daysLeft: number) => {
    if (daysLeft <= 7) return "text-red-600 bg-red-50 border-red-200"
    if (daysLeft <= 14) return "text-amber-600 bg-amber-50 border-amber-200"
    return "text-slate-600 bg-slate-50 border-slate-200"
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium text-slate-700">Upcoming Deadlines</h2>
        <button className="text-xs text-slate-500 hover:text-slate-700 transition-colors">
          View all
        </button>
      </div>

      <div className="relative space-y-0">
        {deadlines.map((deadline, index) => {
          const Icon = getPriorityIcon(deadline.priority)
          const isLast = index === deadlines.length - 1

          return (
            <div key={index} className="relative flex gap-3 group">
              {/* Timeline */}
              <div className="flex flex-col items-center">
                <div
                  className={`relative z-10 w-2 h-2 rounded-full ${getPriorityColor(
                    deadline.priority
                  )} ring-4 ring-white`}
                />
                {!isLast && (
                  <div className="w-0.5 h-full bg-slate-200 -mt-1" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pb-6 -mt-1">
                <div className="flex items-start justify-between gap-3 p-3 rounded-lg bg-white border border-slate-200 group-hover:shadow-sm transition-all">
                  <div className="flex-1 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <Icon className="w-3.5 h-3.5 text-slate-500" />
                      <p className="text-sm font-medium text-slate-900">
                        {deadline.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500">
                        {deadline.date}
                      </span>
                      <span
                        className={`inline-flex items-center px-1.5 py-0.5 text-[10px] font-medium rounded-md border ${getUrgencyStyle(
                          deadline.daysLeft
                        )}`}
                      >
                        {deadline.daysLeft === 0
                          ? "Due today"
                          : deadline.daysLeft === 1
                          ? "1 day left"
                          : `${deadline.daysLeft} days left`}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 transition-colors" />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}