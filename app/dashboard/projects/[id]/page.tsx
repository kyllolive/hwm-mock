import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  IconArrowLeft,
  IconMapPin,
  IconBuilding,
  IconCalendar,
  IconFileText,
  IconChartBar,
  IconPlus,
  IconDownload,
  IconDots,
} from "@tabler/icons-react"
import { projectDetails, projectWasteLogs, projectWasteChartData } from "./mock-data"
import { ProjectProfileCard } from "./components/project-profile-card"
import { WasteBreakdownChart } from "./components/waste-breakdown-chart"
import { WasteLogsTable } from "./components/waste-logs-table"

interface ProjectDetailPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params
  const project = projectDetails[id]
  const wasteLogs = projectWasteLogs[id] || []
  const chartData = projectWasteChartData[id] || []

  // If project not found, show error
  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 p-12">
        <h1 className="text-2xl font-semibold text-gray-900">Project not found</h1>
        <Link href="/dashboard/projects">
          <Button variant="outline">
            <IconArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
          </Button>
        </Link>
      </div>
    )
  }

  // Calculate quick stats
  const totalLogs = wasteLogs.length
  const totalWaste = wasteLogs.reduce((sum, log) => sum + log.volume, 0)

  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-sm">
          <Link
            href="/dashboard/projects"
            className="flex items-center gap-1.5 text-slate-500 hover:text-slate-900 transition-colors"
          >
            <IconArrowLeft className="w-4 h-4" stroke={2} />
            <span className="font-medium">Projects</span>
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-slate-900 font-medium truncate max-w-[200px]">{project.name}</span>
        </div>

        {/* Hero Header with Gradient */}
        <div className="relative overflow-hidden bg-white border border-slate-200 rounded-xl shadow-sm">
          {/* Background gradient decoration */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-50/50 opacity-50"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-50/30 to-transparent rounded-full blur-3xl"></div>

          <div className="relative p-8">
            <div className="flex items-start justify-between gap-6">
              {/* Left: Project Info */}
              <div className="flex items-start gap-5 flex-1 min-w-0">
                {/* Project Icon */}
                <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br from-slate-100 to-slate-50 border-2 border-white shadow-lg flex items-center justify-center text-3xl">
                  {project.icon}
                </div>

                {/* Project Details */}
                <div className="flex-1 min-w-0">
                  <h1 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">
                    {project.name}
                  </h1>

                  {/* Metadata Pills */}
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white/80 backdrop-blur-sm rounded-lg border border-slate-200 shadow-sm">
                      <IconBuilding className="w-3.5 h-3.5 text-slate-500" stroke={2} />
                      <span className="text-xs font-medium text-slate-700">{project.type}</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white/80 backdrop-blur-sm rounded-lg border border-slate-200 shadow-sm">
                      <IconMapPin className="w-3.5 h-3.5 text-slate-500" stroke={2} />
                      <span className="text-xs font-medium text-slate-700">{project.region}</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white/80 backdrop-blur-sm rounded-lg border border-slate-200 shadow-sm">
                      <IconFileText className="w-3.5 h-3.5 text-slate-500" stroke={2} />
                      <span className="text-xs font-medium text-slate-700">
                        PSIC: {project.psicCode}
                      </span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white/80 backdrop-blur-sm rounded-lg border border-slate-200 shadow-sm">
                      <IconCalendar className="w-3.5 h-3.5 text-slate-500" stroke={2} />
                      <span className="text-xs font-medium text-slate-700">
                        {project.createdDate}
                      </span>
                    </div>
                  </div>

                  {/* Quick Stats Row */}
                  <div className="flex items-center gap-6">
                    <div className="flex items-baseline gap-2">
                      <div className="text-2xl font-bold text-slate-900">{totalLogs}</div>
                      <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                        Logs
                      </div>
                    </div>
                    <div className="w-px h-8 bg-slate-200"></div>
                    <div className="flex items-baseline gap-2">
                      <div className="text-2xl font-bold text-slate-900">
                        {totalWaste.toFixed(1)}
                      </div>
                      <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                        Total kg
                      </div>
                    </div>
                    <div className="w-px h-8 bg-slate-200"></div>
                    <div className="flex items-baseline gap-2">
                      <div className="text-2xl font-bold text-slate-900">{totalWaste}</div>
                      <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                        Total Volume
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Action Buttons */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 border-slate-200 hover:bg-slate-50"
                >
                  <IconDownload className="w-4 h-4" stroke={2} />
                  <span className="hidden sm:inline">Export</span>
                </Button>
                <Button size="sm" className="gap-2 bg-slate-900 hover:bg-slate-800">
                  <IconPlus className="w-4 h-4" stroke={2} />
                  <span className="hidden sm:inline">Add Log</span>
                </Button>
                <Button variant="ghost" size="sm" className="w-9 h-9 p-0">
                  <IconDots className="w-4 h-4" stroke={2} />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Sidebar: Project Profile */}
          <div className="lg:col-span-1 space-y-6">
            <ProjectProfileCard project={project} />
          </div>

          {/* Right Content: Chart + Table */}
          <div className="lg:col-span-2 space-y-6">
            {/* Waste Breakdown Chart */}
            <WasteBreakdownChart data={chartData} />

            {/* Waste Logs Table */}
            <WasteLogsTable logs={wasteLogs} />
          </div>
        </div>
      </div>
    </div>
  )
}
