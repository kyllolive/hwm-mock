import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ApplicationItem } from "./components/application-item"
import { DocumentsTab } from "./components/documents-tab"
import { MapPin, Building2, Calendar } from "lucide-react"
import { projectDetails, projectPermits, projectDocuments } from "./mock-data"

interface ProjectDetailPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params
  const project = projectDetails[id]
  const permits = projectPermits[id] || []
  const documents = projectDocuments[id] || []

  // If project not found, show error
  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 p-12">
        <h1 className="text-2xl font-semibold text-gray-900">Project not found</h1>
        <Link href="/dashboard/projects">
          <Button variant="outline">← Back to Projects</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Back Button */}
        <Link href="/dashboard/projects">
          <Button variant="ghost" className="gap-2 -ml-2 text-slate-600 hover:text-slate-900">
            ← Back to Projects
          </Button>
        </Link>

        {/* Project Header Card */}
        <div className="bg-white border border-slate-200 rounded-lg p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-start gap-4">
              {/* Project Icon */}
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center text-2xl">
                {project.icon}
              </div>

              {/* Project Info */}
              <div className="flex-1">
                <h1 className="text-xl font-semibold text-slate-900 mb-2">{project.name}</h1>

                {/* Metadata Grid */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    <span>{project.type}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{project.region}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-slate-400">•</span>
                    <span>PSIC: {project.psicCode}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>Created {project.createdDate}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <Button size="sm" className="h-8 gap-2">
              + New Application
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="applications" className="space-y-6">
          <TabsList className="bg-white border border-slate-200 p-1">
            <TabsTrigger value="applications" className="data-[state=active]:bg-slate-100">
              Applications
            </TabsTrigger>
            <TabsTrigger value="documents" className="data-[state=active]:bg-slate-100">
              Documents
            </TabsTrigger>
            <TabsTrigger value="activity" className="data-[state=active]:bg-slate-100">
              Activity
            </TabsTrigger>
          </TabsList>

          <TabsContent value="applications" className="space-y-6">
            {permits.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-lg p-8 text-center">
                <p className="text-sm text-slate-500">No applications yet</p>
              </div>
            ) : (
              permits.map((permit) => (
                <ApplicationItem key={permit.id} permit={permit} projectId={id} />
              ))
            )}
          </TabsContent>

          <TabsContent value="documents">
            <DocumentsTab documents={documents} />
          </TabsContent>

          <TabsContent value="activity">
            <div className="bg-white border border-slate-200 rounded-lg p-8 text-center">
              <p className="text-sm text-slate-500">Activity view coming soon</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
