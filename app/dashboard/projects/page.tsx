import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ProjectListItemCard } from "./components/project-list-item"
import { projectsList, projectsLimits } from "./mock-data"

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">
          My Projects ({projectsLimits.current}/{projectsLimits.total})
        </h1>
        <div className="flex gap-3">
          <Button variant="outline">Filter</Button>
          <Button>+ New Project</Button>
        </div>
      </div>

      {/* Projects List */}
      <div className="space-y-4">
        {projectsList.map((project) => (
          <ProjectListItemCard key={project.id} project={project} />
        ))}
      </div>

      {/* Upgrade Banner */}
      <Card className="border-blue-200 bg-blue-50 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">💡</span>
            <p className="font-medium text-gray-900">
              Upgrade to Business tier for unlimited projects
            </p>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">
            Upgrade Now
          </Button>
        </div>
      </Card>
    </div>
  )
}
