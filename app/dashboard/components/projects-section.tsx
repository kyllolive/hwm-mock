import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Project } from "../mock-data"

interface ProjectsSectionProps {
  projects: Project[]
  projectLimits: {
    used: number
    total: number
    plan: string
  }
}

export function ProjectsSection({
  projects,
  projectLimits,
}: ProjectsSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-medium">
          My Projects ({projectLimits.used}/{projectLimits.total} used){" "}
          {projectLimits.plan === "free" && "🆓"}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className="rounded-lg border border-gray-200 bg-gray-50 p-4"
          >
            <div className="space-y-2">
              <h3 className="flex items-center gap-2 font-medium text-gray-900">
                <span>{project.icon}</span>
                <span>{project.name}</span>
              </h3>
              <div className="space-y-1.5">
                {project.permits.map((permit, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm">
                    <span className="font-medium text-gray-700">
                      {permit.type}:
                    </span>
                    <span className="flex items-center gap-1">
                      <span>{permit.icon}</span>
                      <span className="text-gray-600">{permit.status}</span>
                      {permit.daysElapsed && (
                        <span className="text-gray-500">
                          ({permit.daysElapsed})
                        </span>
                      )}
                    </span>
                  </div>
                ))}
              </div>
              {project.progress !== undefined && (
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>Progress:</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-200">
                    <div
                      className="h-2 rounded-full bg-blue-600"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
              )}
              <p className="text-xs text-gray-500">
                Last update: {project.lastUpdate}
              </p>
            </div>
          </div>
        ))}

        <Button
          variant="outline"
          className="w-full"
          disabled={projectLimits.used >= projectLimits.total}
        >
          + Add New Project (
          {projectLimits.total - projectLimits.used} remaining)
        </Button>
      </CardContent>
    </Card>
  )
}
