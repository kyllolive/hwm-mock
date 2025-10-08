import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ComplianceTrendData } from "../mock-data"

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
  const chartHeight = 80

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg font-medium">
          <span>📈</span>
          <span>Compliance Insights</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Simple bar chart */}
        <div className="space-y-2">
          <h3 className="text-center text-sm font-medium text-gray-700">
            Compliance Trend (6 months)
          </h3>
          <div className="flex items-end justify-between gap-2 border-b border-gray-200 pb-1">
            {trendData.map((data, index) => {
              const height = (data.score / maxScore) * chartHeight
              return (
                <div
                  key={index}
                  className="flex flex-1 flex-col items-center gap-1"
                >
                  <div
                    className="w-full rounded-t bg-blue-600"
                    style={{ height: `${height}px` }}
                    title={`${data.month}: ${data.score}%`}
                  />
                  <span className="text-xs text-gray-600">{data.month}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Stats */}
        <div className="text-center text-sm text-gray-700">
          <span className="font-medium">{stats.activePermits}</span> Permits
          Active |{" "}
          <span className="font-medium">{stats.pendingPermits}</span> Pending |{" "}
          <span className="font-medium">{stats.expiredPermits}</span> Expired
        </div>
      </CardContent>
    </Card>
  )
}
