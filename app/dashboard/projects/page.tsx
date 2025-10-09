import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, SlidersHorizontal, Grid3x3, List, ChevronDown } from "lucide-react"
import { ProjectListItemCard } from "./components/project-list-item"
import { projectsList, projectsLimits } from "./mock-data"

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header Bar */}
        <div className="flex items-center gap-3 mb-6">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search Projects..."
              className="pl-9 bg-white border-slate-200 focus:border-slate-300"
            />
          </div>

          {/* View Controls */}
          <div className="flex items-center gap-2">
            {/* Filter Button */}
            <Button variant="outline" size="sm" className="gap-2">
              <SlidersHorizontal className="w-4 h-4" />
            </Button>

            {/* View Toggle */}
            <div className="flex items-center border border-slate-200 rounded-md bg-white">
              <button className="p-2 hover:bg-slate-50 rounded-l-md border-r border-slate-200">
                <Grid3x3 className="w-4 h-4 text-slate-600" />
              </button>
              <button className="p-2 hover:bg-slate-50 rounded-r-md">
                <List className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            {/* Add New Dropdown */}
            <Button className="gap-2">
              Add New...
              <ChevronDown className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projectsList.map((project) => (
            <ProjectListItemCard key={project.id} project={project} />
          ))}
        </div>

        {/* Usage Notice (Optional - can be removed) */}
        {projectsLimits.current >= projectsLimits.total && (
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-blue-900">
                You've reached your project limit ({projectsLimits.current}/{projectsLimits.total}). Upgrade for more.
              </p>
              <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                Upgrade
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
