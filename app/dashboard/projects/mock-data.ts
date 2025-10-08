// Mock data for Projects Page

export interface ProjectListItem {
  id: string
  name: string
  icon: string
  location: string
  status: "Active" | "Planning" | "On Hold" | "Completed"
  projectType: string
  permitsCurrent: number
  permitsTotal: number
  documentsCount: number
  progress: number
  createdDate: string
  lastUpdated: string
}

export const projectsList: ProjectListItem[] = [
  {
    id: "1",
    name: "Batangas Plant",
    icon: "🏭",
    location: "Region IV-A",
    status: "Active",
    projectType: "Manufacturing Facility",
    permitsCurrent: 3,
    permitsTotal: 5,
    documentsCount: 12,
    progress: 60,
    createdDate: "Jan 5, 2024",
    lastUpdated: "2 hours ago",
  },
  {
    id: "2",
    name: "Laguna Warehouse",
    icon: "🏢",
    location: "Region IV-A",
    status: "Active",
    projectType: "Storage Facility",
    permitsCurrent: 2,
    permitsTotal: 3,
    documentsCount: 8,
    progress: 66,
    createdDate: "Mar 10, 2024",
    lastUpdated: "Yesterday",
  },
  {
    id: "3",
    name: "Cavite Expansion",
    icon: "🏗️",
    location: "Region IV-A",
    status: "Planning",
    projectType: "Future Manufacturing Site",
    permitsCurrent: 0,
    permitsTotal: 4,
    documentsCount: 3,
    progress: 10,
    createdDate: "Oct 1, 2024",
    lastUpdated: "3 days ago",
  },
]

export const projectsLimits = {
  current: 2,
  total: 3,
  tier: "free",
}
