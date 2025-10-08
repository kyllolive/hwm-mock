import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity } from "../mock-data"

interface RecentActivityProps {
  activities: Activity[]
}

export function RecentActivity({ activities }: RecentActivityProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-medium">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {activities.map((activity, index) => (
            <div key={index} className="text-sm text-gray-700">
              <span>• </span>
              <span>{activity.description}</span>
              <span className="text-gray-500"> - {activity.timestamp}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
