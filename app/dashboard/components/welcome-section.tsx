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
    <div className="relative overflow-hidden rounded-lg bg-white border border-slate-200 px-6 py-5">
      <div className="flex items-center justify-between gap-8">
        {/* Left: Greeting */}
        <div className="flex-1">
          <h1 className="text-lg font-semibold text-slate-900">
            {getGreeting()}, {firstName}
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">{userInfo.company}</p>
        </div>

        {/* Right: Stats - Compact Row */}
        <div className="flex items-center gap-8">
          {/* Compliance Score */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="flex items-center gap-1.5 justify-end">
                <span className="text-3xl font-semibold text-slate-900 leading-none">
                  {userInfo.complianceScore}%
                </span>
                <div
                  className={`flex items-center gap-0.5 ${isPositiveTrend ? "text-emerald-600" : "text-rose-600"}`}
                >
                  {isPositiveTrend ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  <span className="text-sm font-medium">
                    {Math.abs(userInfo.complianceChange)}%
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-1">Storage Capacity</p>
            </div>
          </div>

          {/* Active Projects */}
          <div className="text-right">
            <div className="text-3xl font-semibold text-slate-900 leading-none">2</div>
            <div className="text-xs text-slate-400 mt-1">Active Projects</div>
          </div>

          {/* Pending Tasks */}
          <div className="text-right">
            <div className="text-3xl font-semibold text-amber-600 leading-none">3</div>
            <div className="text-xs text-slate-400 mt-1">Pending Collections</div>
          </div>
        </div>
      </div>
    </div>
  )
}
