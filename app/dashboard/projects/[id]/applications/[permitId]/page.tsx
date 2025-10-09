import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ApplicationHeader } from "./components/application-header"
import { OverviewTab } from "./components/overview-tab"
import { SignedSealedTab } from "./components/signed-sealed-tab"
import { ActivityTab } from "./components/activity-tab"
import { projectDetails, projectPermits } from "../../mock-data"
import { notFound } from "next/navigation"

interface ApplicationDetailPageProps {
  params: Promise<{
    id: string
    permitId: string
  }>
}

export default async function ApplicationDetailPage({ params }: ApplicationDetailPageProps) {
  const { id: projectId, permitId } = await params

  const project = projectDetails[projectId]
  const permits = projectPermits[projectId] || []
  const permit = permits.find((p) => p.id === permitId)

  if (!project || !permit) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Header with breadcrumbs and actions */}
        <ApplicationHeader project={project} permit={permit} projectId={projectId} />

        {/* Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-white border border-slate-200 p-1">
            <TabsTrigger value="overview" className="data-[state=active]:bg-slate-100">
              Overview
            </TabsTrigger>
            <TabsTrigger value="signed-sealed" className="data-[state=active]:bg-slate-100">
              Signed & Sealed
            </TabsTrigger>
            <TabsTrigger value="activity" className="data-[state=active]:bg-slate-100">
              Activity
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <OverviewTab permit={permit} projectId={projectId} />
          </TabsContent>

          <TabsContent value="signed-sealed">
            <SignedSealedTab permit={permit} />
          </TabsContent>

          <TabsContent value="activity">
            <ActivityTab permitId={permitId} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
