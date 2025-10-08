"use client"

import { ComplianceTrendData } from "../mock-data"
import { TrendingUp, TrendingDown, Activity, FileCheck, Clock, AlertTriangle } from "lucide-react"

interface ComplianceInsightsProps {
  trendData: ComplianceTrendData[]
  stats: {
    activePermits: number
    pendingPermits: number
    expiredPermits: number
  }
}

export function ComplianceInsights({
  trendData,
  stats,
}: ComplianceInsightsProps) {
  // Calculate max score for scaling
  const maxScore = Math.max(...trendData.map((d) => d.score))
  const chartHeight = 120

  // Calculate trend
  const currentScore = trendData[trendData.length - 1]?.score || 0
  const previousScore = trendData[trendData.length - 2]?.score || 0
  const trend = currentScore - previousScore
  const trendPercentage = previousScore > 0 ? ((trend / previousScore) * 100).toFixed(1) : "0"

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
              <Activity className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <h2 className="text-sm font-medium text-slate-900">Compliance Score</h2>
              <p className="text-xs text-slate-500">Last 6 months performance</p>
            </div>
          </div>

          {/* Current Score Badge */}
          <div className="flex items-center gap-2">
            <div className="text-right">
              <div className="text-2xl font-semibold text-slate-900">{currentScore}%</div>
              <div className="flex items-center gap-1 text-xs">
                {trend >= 0 ? (
                  <>
                    <TrendingUp className="w-3 h-3 text-emerald-600" />
                    <span className="text-emerald-600">+{trendPercentage}%</span>
                  </>
                ) : (
                  <>
                    <TrendingDown className="w-3 h-3 text-red-600" />
                    <span className="text-red-600">{trendPercentage}%</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="p-6">
        <div className="space-y-4">
          {/* Bar Chart with Gradient */}
          <div className="relative">
            <div className="flex items-end justify-between gap-1.5">
              {trendData.map((data, index) => {
                const height = (data.score / maxScore) * chartHeight
                const isLast = index === trendData.length - 1

                return (
                  <div
                    key={index}
                    className="group relative flex-1 flex flex-col items-center"
                  >
                    {/* Hover tooltip */}
                    <div className="absolute -top-8 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
                      {data.score}%
                    </div>

                    {/* Bar */}
                    <div
                      className="relative w-full overflow-hidden rounded-t-md transition-all duration-300 hover:opacity-80"
                      style={{ height: `${height}px` }}
                    >
                      <div
                        className={`absolute inset-0 ${
                          isLast
                            ? 'bg-gradient-to-t from-blue-600 to-blue-400'
                            : 'bg-gradient-to-t from-slate-300 to-slate-200'
                        }`}
                      />
                    </div>

                    {/* Month label */}
                    <span className="text-[10px] text-slate-500 mt-2">{data.month}</span>
                  </div>
                )
              })}
            </div>

            {/* Baseline */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-slate-200" />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3 pt-4">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative bg-slate-50 rounded-lg p-3 border border-slate-100 group-hover:border-emerald-200 transition-colors">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                    <FileCheck className="w-3 h-3 text-emerald-600" />
                  </div>
                  <div className="flex-1">
                    <div className="text-lg font-semibold text-slate-900">{stats.activePermits}</div>
                    <div className="text-xs text-slate-500">Active</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-50 to-amber-100 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative bg-slate-50 rounded-lg p-3 border border-slate-100 group-hover:border-amber-200 transition-colors">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center">
                    <Clock className="w-3 h-3 text-amber-600" />
                  </div>
                  <div className="flex-1">
                    <div className="text-lg font-semibold text-slate-900">{stats.pendingPermits}</div>
                    <div className="text-xs text-slate-500">Pending</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-red-50 to-red-100 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative bg-slate-50 rounded-lg p-3 border border-slate-100 group-hover:border-red-200 transition-colors">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
                    <AlertTriangle className="w-3 h-3 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <div className="text-lg font-semibold text-slate-900">{stats.expiredPermits}</div>
                    <div className="text-xs text-slate-500">Expired</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}