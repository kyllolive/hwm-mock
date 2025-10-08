// Mock data for DENR Compliance Portal Dashboard

export interface UserInfo {
  name: string
  company: string
  complianceScore: number
}

export interface PermitStatus {
  type: string
  status: "Draft" | "Submitted" | "In Review" | "Approved"
  icon: string
  daysElapsed?: string
}

export interface Project {
  id: string
  name: string
  icon: string
  permits: PermitStatus[]
  lastUpdate: string
  progress?: number
}

export interface Deadline {
  date: string
  description: string
  icon: string
  priority: "high" | "medium" | "low"
}

export interface Activity {
  description: string
  timestamp: string
}

export interface Permit {
  type: string
  status: "Active" | "Renewal" | "Draft" | "Expired"
  validUntil: string | null
  daysLeft: number | null
}

export interface ComplianceTrendData {
  month: string
  score: number
}

// User Information
export const userInfo: UserInfo = {
  name: "Juan Dela Cruz",
  company: "ABC Manufacturing Corp.",
  complianceScore: 85,
}

// Projects Data
export const projects: Project[] = [
  {
    id: "1",
    name: "Batangas Plant",
    icon: "🏭",
    permits: [
      { type: "ECC", status: "Approved", icon: "✅" },
      { type: "PTO", status: "In Review", icon: "🔄", daysElapsed: "2 days" },
      { type: "DP", status: "Draft", icon: "📝" },
    ],
    lastUpdate: "2 hours ago",
  },
  {
    id: "2",
    name: "Laguna Warehouse",
    icon: "🏢",
    permits: [
      { type: "ECC", status: "Submitted", icon: "📤" },
      { type: "Hazwaste", status: "Approved", icon: "✅" },
    ],
    lastUpdate: "5 hours ago",
    progress: 60,
  },
]

// Project Limits
export const projectLimits = {
  used: 2,
  total: 3,
  plan: "free",
}

// Upcoming Deadlines
export const upcomingDeadlines: Deadline[] = [
  {
    date: "Oct 15",
    description: "Quarterly SMR Report",
    icon: "⚠️",
    priority: "high",
  },
  {
    date: "Oct 30",
    description: "PTO Renewal Due",
    icon: "🔔",
    priority: "high",
  },
  {
    date: "Nov 1",
    description: "Annual Hazwaste Inventory",
    icon: "📋",
    priority: "medium",
  },
]

// Recent Activity
export const recentActivity: Activity[] = [
  { description: "PTO Review started", timestamp: "2 hrs ago" },
  { description: "Document uploaded", timestamp: "5 hrs ago" },
  { description: "ECC Approved! 🎉", timestamp: "Yesterday" },
]

// Permits Overview
export const permits: Permit[] = [
  {
    type: "ECC",
    status: "Active",
    validUntil: "Dec 31, 2025",
    daysLeft: 87,
  },
  {
    type: "PTO",
    status: "Renewal",
    validUntil: "Oct 30, 2024",
    daysLeft: 23,
  },
  {
    type: "Hazwaste ID",
    status: "Active",
    validUntil: "Jan 15, 2026",
    daysLeft: 102,
  },
  {
    type: "Discharge",
    status: "Draft",
    validUntil: null,
    daysLeft: null,
  },
]

// Compliance Insights Data (6 months)
export const complianceTrend: ComplianceTrendData[] = [
  { month: "J", score: 72 },
  { month: "F", score: 75 },
  { month: "M", score: 78 },
  { month: "A", score: 82 },
  { month: "M", score: 83 },
  { month: "J", score: 85 },
]

// Quick Stats
export const quickStats = {
  activePermits: 3,
  pendingPermits: 1,
  expiredPermits: 0,
}
