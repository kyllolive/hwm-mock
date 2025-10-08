"use client"

import { UserInfo } from "../mock-data"
import { TrendingUp, TrendingDown, Activity } from "lucide-react"

interface WelcomeSectionProps {
  userInfo: UserInfo
}

export function WelcomeSection({ userInfo }: WelcomeSectionProps) {
  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return "Good morning"
    if (hour < 18) return "Good afternoon"
    return "Good evening"
  }

  const firstName = userInfo.name.split(" ")[0]
  const isPositiveTrend = userInfo.complianceChange >= 0

  return (
    <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 p-8">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-slate-100/50 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />

      <div className="relative space-y-4">
        {/* Greeting */}
        <div>
          <h1 className="text-2xl font-light text-slate-900">
            {getGreeting()}, {firstName}
          </h1>
          <p className="text-sm text-slate-600 mt-1">{userInfo.company}</p>
        </div>

        {/* Stats Pills */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Compliance Score */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-full border border-slate-200">
            <Activity className="w-4 h-4 text-slate-600" />
            <span className="text-sm font-medium text-slate-700">
              Compliance Score
            </span>
            <span className="text-lg font-semibold text-slate-900">
              {userInfo.complianceScore}%
            </span>
            <div className={`flex items-center gap-0.5 ${isPositiveTrend ? 'text-emerald-600' : 'text-rose-600'}`}>
              {isPositiveTrend ? (
                <TrendingUp className="w-3.5 h-3.5" />
              ) : (
                <TrendingDown className="w-3.5 h-3.5" />
              )}
              <span className="text-xs font-medium">
                {Math.abs(userInfo.complianceChange)}%
              </span>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-full border border-slate-200">
            <span className="text-sm text-slate-600">Active Projects:</span>
            <span className="text-sm font-semibold text-slate-900">2</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-full border border-slate-200">
            <span className="text-sm text-slate-600">Pending Tasks:</span>
            <span className="text-sm font-semibold text-amber-600">3</span>
          </div>
        </div>
      </div>
    </div>
  )
}