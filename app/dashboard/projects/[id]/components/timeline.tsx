import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TimelineEvent } from "../mock-data"

interface TimelineProps {
  events: TimelineEvent[]
}

export function Timeline({ events }: TimelineProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          Recent Activity Timeline
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {events.map((event, index) => (
          <div key={event.id} className="space-y-2">
            <p className="text-sm font-medium text-gray-500">{event.date}</p>
            <div className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className="h-3 w-3 rounded-full bg-blue-600" />
                {index < events.length - 1 && (
                  <div className="w-0.5 flex-1 bg-gray-200" />
                )}
              </div>
              <div className="flex-1 pb-6">
                <h3 className="font-semibold text-gray-900">{event.title}</h3>
                <p className="mt-1 text-sm text-gray-600">
                  {event.description}
                </p>
              </div>
            </div>
          </div>
        ))}

        <Button variant="outline" className="w-full">
          Load More...
        </Button>
      </CardContent>
    </Card>
  )
}
