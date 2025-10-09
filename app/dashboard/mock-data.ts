// Mock data for DENR Compliance Portal Dashboard

import type { ApplicationStatus } from "@/app/dashboard/components/badges"

export interface UserInfo {
  name: string
  company: string
  complianceScore: number
  complianceChange: number // Added for trend indicator
}

export interface PermitStatus {
  type: string
  status: ApplicationStatus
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
  action: "created" | "updated" | "deleted" | "uploaded" | "submitted" | "approved" // Action type
  user: string // User name for avatar/initials
  userInitials: string // User initials for avatar
}

export interface Permit {
  type: string
  status: ApplicationStatus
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
      { type: "ECC", status: "approved" },
      { type: "PTO", status: "pending", daysElapsed: "2 days" },
      { type: "DP", status: "submitted" },
    ],
    lastUpdate: "2 hours ago",
    progress: 75,
  },
  {
    id: "2",
    name: "Laguna Warehouse",
    type: "warehouse",
    permits: [
      { type: "ECC", status: "submitted" },
      { type: "Hazwaste", status: "approved" },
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
    title: "ECC Certificate",
    description: "Environmental Compliance Certificate approved for Batangas Plant",
    timestamp: "2 hrs ago",
    action: "approved",
    user: "DENR Officer",
    userInitials: "DO"
  },
  {
    title: "Project Documents",
    description: "ECC Certificate uploaded to Batangas Plant project",
    timestamp: "5 hrs ago",
    action: "uploaded",
    user: "Juan Dela Cruz",
    userInitials: "JD"
  },
  {
    title: "PTO Application",
    description: "Permit to Operate application submitted for review",
    timestamp: "Yesterday",
    action: "submitted",
    user: "Juan Dela Cruz",
    userInitials: "JD"
  },
  {
    title: "Project Settings",
    description: "Updated contact information for Laguna Warehouse",
    timestamp: "2 days ago",
    action: "updated",
    user: "Juan Dela Cruz",
    userInitials: "JD"
  },
]

// Permits Overview
export const permits: Permit[] = [
  {
    type: "ECC",
    status: "approved",
    validUntil: "Dec 31, 2025",
    daysLeft: 87,
  },
  {
    type: "PTO",
    status: "pending",
    validUntil: "Oct 30, 2024",
    daysLeft: 23,
  },
  {
    type: "Hazwaste ID",
    status: "approved",
    validUntil: "Jan 15, 2026",
    daysLeft: 102,
  },
  {
    type: "Discharge",
    status: "submitted",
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