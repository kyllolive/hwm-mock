import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { QuickStats as QuickStatsType } from "../mock-data"

interface QuickStatsProps {
  stats: QuickStatsType
}

export function QuickStats({ stats }: QuickStatsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Quick Stats</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <span>📊</span>
            <span className="text-gray-700">
              Compliance Rate: <strong>{stats.complianceRate}%</strong>
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span>⏱️</span>
            <span className="text-gray-700">
              Avg Processing: <strong>{stats.avgProcessingDays} days</strong>
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span>💰</span>
            <span className="text-gray-700">
              Total Fees Paid: <strong>{stats.totalFeesPaid}</strong>
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
