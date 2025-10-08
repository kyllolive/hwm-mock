import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Milestone } from "../mock-data"

interface ProjectProgressProps {
  progress: number
  milestones: Milestone[]
}

export function ProjectProgress({ progress, milestones }: ProjectProgressProps) {
  const getMilestoneIcon = (milestone: Milestone) => {
    return <span className="text-base">{milestone.icon}</span>
  }

  const getMilestoneStyle = (status: Milestone["status"]) => {
    switch (status) {
      case "completed":
        return "text-green-600"
      case "in_progress":
        return "text-blue-600"
      case "pending":
        return "text-gray-400"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          Project Progress
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="h-3 w-full rounded-full bg-gray-200">
            <div
              className="h-3 rounded-full bg-blue-600 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-right text-sm font-semibold text-gray-700">
            {progress}%
          </p>
        </div>

        {/* Milestones */}
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-gray-900">Milestones:</h3>
          <div className="space-y-2">
            {milestones.map((milestone) => (
              <div
                key={milestone.id}
                className={`flex items-center gap-2 text-sm ${getMilestoneStyle(milestone.status)}`}
              >
                {getMilestoneIcon(milestone)}
                <span>{milestone.name}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
