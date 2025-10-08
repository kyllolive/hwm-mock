"use client"

import { Deadline } from "../mock-data"

interface UpcomingDeadlinesProps {
  deadlines: Deadline[]
}

export function UpcomingDeadlines({ deadlines }: UpcomingDeadlinesProps) {
  const getUrgencyColor = (daysLeft: number) => {
    if (daysLeft <= 3) return "text-red-600"
    if (daysLeft <= 7) return "text-amber-600"
    return "text-slate-500"
  }

  const getProgressRing = (daysLeft: number) => {
    if (daysLeft <= 3) return "stroke-red-500"
    if (daysLeft <= 7) return "stroke-amber-500"
    return "stroke-slate-300"
  }

  const getProgressPercentage = (daysLeft: number) => {
    // Simulate progress based on urgency (more urgent = more filled)
    if (daysLeft <= 3) return 75
    if (daysLeft <= 7) return 45
    return 20
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-slate-900">Deadlines</h2>
        <button className="text-sm text-slate-500 hover:text-slate-700 transition-colors">
          View all
        </button>
      </div>

      <div className="space-y-1">
        {deadlines.slice(0, 3).map((deadline, index) => {
          const percentage = getProgressPercentage(deadline.daysLeft)
          const circumference = 2 * Math.PI * 8 // radius = 8
          const strokeDashoffset = circumference - (percentage / 100) * circumference

          return (
            <div
              key={index}
              className="flex items-center gap-3 py-3 hover:bg-slate-50 rounded-lg transition-colors px-2 -mx-2"
            >
              {/* Progress Ring Indicator */}
              <div className="flex-shrink-0">
                <svg className="w-6 h-6 -rotate-90" viewBox="0 0 20 20">
                  <circle
                    cx="10"
                    cy="10"
                    r="8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-slate-200"
                  />
                  <circle
                    cx="10"
                    cy="10"
                    r="8"
                    fill="none"
                    strokeWidth="2"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className={getProgressRing(deadline.daysLeft)}
                  />
                </svg>
              </div>

              {/* Deadline Description */}
              <p className="text-sm text-slate-900 truncate flex-1">
                {deadline.description}
              </p>

              {/* Days Left */}
              <span className={`text-sm font-medium whitespace-nowrap ${getUrgencyColor(deadline.daysLeft)}`}>
                {deadline.daysLeft === 0
                  ? "Today"
                  : deadline.daysLeft === 1
                  ? "1 day"
                  : `${deadline.daysLeft} days`}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}