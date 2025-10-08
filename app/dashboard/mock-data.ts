// Mock data for DENR Compliance Portal Dashboard

export interface UserInfo {
  name: string
  company: string
  complianceScore: number
  complianceChange: number // Added for trend indicator
}

export interface PermitStatus {
  type: string
  status: "Draft" | "Submitted" | "In Review" | "Approved"
  daysElapsed?: string
}

export interface Project {
  id: string
  name: string
  type: "factory" | "warehouse" | "office" // Added for icon mapping
  permits: PermitStatus[]
  lastUpdate: string
  progress?: number
}

export interface Deadline {
  date: string
  description: string
  priority: "high" | "medium" | "low"
  daysLeft: number // Added for countdown
}

export interface Activity {
  title: string
  description?: string
  timestamp: string
  type: "success" | "info" | "warning" // Added for icon/color mapping
  status?: string // Status pill text (e.g., "Approved", "In Review")
  user: string // User name for avatar/initials
  userInitials: string // User initials for avatar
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
  complianceChange: 3, // +3% from last month
}

// Projects Data
export const projects: Project[] = [
  {
    id: "1",
    name: "Batangas Plant",
    type: "factory",
    permits: [
      { type: "ECC", status: "Approved" },
      { type: "PTO", status: "In Review", daysElapsed: "2 days" },
      { type: "DP", status: "Draft" },
    ],
    lastUpdate: "2 hours ago",
    progress: 75,
  },
  {
    id: "2",
    name: "Laguna Warehouse",
    type: "warehouse",
    permits: [
      { type: "ECC", status: "Submitted" },
      { type: "Hazwaste", status: "Approved" },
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
    priority: "high",
    daysLeft: 7,
  },
  {
    date: "Oct 30",
    description: "PTO Renewal Due",
    priority: "high",
    daysLeft: 22,
  },
  {
    date: "Nov 1",
    description: "Annual Hazwaste Inventory",
    priority: "medium",
    daysLeft: 24,
  },
]

// Recent Activity
export const recentActivity: Activity[] = [
  {
    title: "PTO Review started",
    description: "Permit to Operate application is now under review",
    timestamp: "2 hrs ago",
    type: "info",
    status: "In Review",
    user: "DENR Officer",
    userInitials: "DO"
  },
  {
    title: "Document uploaded",
    description: "ECC Certificate uploaded to Batangas Plant project",
    timestamp: "5 hrs ago",
    type: "info",
    status: "Uploaded",
    user: "Juan Dela Cruz",
    userInitials: "JD"
  },
  {
    title: "ECC Approved",
    description: "Environmental Compliance Certificate approved for Batangas Plant",
    timestamp: "Yesterday",
    type: "success",
    status: "Approved",
    user: "DENR Officer",
    userInitials: "DO"
  },
  {
    title: "Quarterly SMR Report due soon",
    description: "Self-Monitoring Report submission deadline in 7 days",
    timestamp: "2 days ago",
    type: "warning",
    status: "Due Soon",
    user: "System",
    userInitials: "SY"
  },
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