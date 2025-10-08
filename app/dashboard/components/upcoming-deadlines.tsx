import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Deadline } from "../mock-data"

interface UpcomingDeadlinesProps {
  deadlines: Deadline[]
}

export function UpcomingDeadlines({ deadlines }: UpcomingDeadlinesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-medium">
          Upcoming Deadlines
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {deadlines.map((deadline, index) => (
            <div
              key={index}
              className="flex items-start gap-3 text-sm"
            >
              <span className="text-base">{deadline.icon}</span>
              <div className="flex-1">
                <span className="font-medium text-gray-900">
                  {deadline.date}
                </span>
                <span className="text-gray-600"> - {deadline.description}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
