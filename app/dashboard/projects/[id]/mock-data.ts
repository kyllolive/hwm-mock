// Mock data for Project Detail Page

export interface ProjectDetail {
  id: string
  name: string
  icon: string
  type: string
  region: string
  createdDate: string
  progress: number
}

export interface PermitDetail {
  id: string
  name: string
  status: "Approved" | "Under Review" | "Draft" | "Expired"
  icon: string
  validUntil?: string
  submittedDate?: string
  lastSaved?: string
  progress?: number
  description?: string
}

export interface Milestone {
  id: string
  name: string
  status: "completed" | "in_progress" | "pending"
  icon: string
}

export interface RequiredAction {
  id: string
  description: string
  icon: string
  priority: "high" | "medium" | "low"
}

export interface TimelineEvent {
  id: string
  date: string
  title: string
  description: string
}

export interface QuickStats {
  complianceRate: number
  avgProcessingDays: number
  totalFeesPaid: string
}

// Project Details
export const projectDetails: Record<string, ProjectDetail> = {
  "1": {
    id: "1",
    name: "Batangas Plant",
    icon: "🏭",
    type: "Manufacturing Facility",
    region: "Region IV-A",
    createdDate: "Jan 5, 2024",
    progress: 75,
  },
  "2": {
    id: "2",
    name: "Laguna Warehouse",
    icon: "🏢",
    type: "Storage Facility",
    region: "Region IV-A",
    createdDate: "Mar 10, 2024",
    progress: 66,
  },
  "3": {
    id: "3",
    name: "Cavite Expansion",
    icon: "🏗️",
    type: "Future Manufacturing Site",
    region: "Region IV-A",
    createdDate: "Oct 1, 2024",
    progress: 10,
  },
}

// Permits for each project
export const projectPermits: Record<string, PermitDetail[]> = {
  "1": [
    {
      id: "p1",
      name: "ECC",
      status: "Approved",
      icon: "✅",
      validUntil: "Dec 31, 2025",
      description: "Environmental Compliance Certificate",
    },
    {
      id: "p2",
      name: "PTO",
      status: "Under Review",
      icon: "🔄",
      submittedDate: "Oct 5, 2024",
      progress: 40,
      description: "Permit to Operate",
    },
    {
      id: "p3",
      name: "Discharge Permit",
      status: "Draft",
      icon: "📝",
      progress: 40,
      lastSaved: "Oct 5",
      description: "Wastewater Discharge Permit",
    },
  ],
  "2": [
    {
      id: "p4",
      name: "ECC",
      status: "Approved",
      icon: "✅",
      validUntil: "Jan 15, 2026",
      description: "Environmental Compliance Certificate",
    },
    {
      id: "p5",
      name: "Hazwaste ID",
      status: "Approved",
      icon: "✅",
      validUntil: "Mar 30, 2025",
      description: "Hazardous Waste Generator ID",
    },
  ],
  "3": [
    {
      id: "p6",
      name: "EIA Study",
      status: "Draft",
      icon: "📝",
      progress: 20,
      lastSaved: "Oct 3",
      description: "Environmental Impact Assessment",
    },
  ],
}

// Milestones for each project
export const projectMilestones: Record<string, Milestone[]> = {
  "1": [
    {
      id: "m1",
      name: "Project Registration",
      status: "completed",
      icon: "✓",
    },
    {
      id: "m2",
      name: "ECC Obtained",
      status: "completed",
      icon: "✓",
    },
    {
      id: "m3",
      name: "Initial Inspection Passed",
      status: "completed",
      icon: "✓",
    },
    {
      id: "m4",
      name: "PTO Under Review",
      status: "in_progress",
      icon: "⏳",
    },
    {
      id: "m5",
      name: "Discharge Permit",
      status: "pending",
      icon: "○",
    },
    {
      id: "m6",
      name: "Full Compliance",
      status: "pending",
      icon: "○",
    },
  ],
  "2": [
    {
      id: "m7",
      name: "Project Registration",
      status: "completed",
      icon: "✓",
    },
    {
      id: "m8",
      name: "ECC Obtained",
      status: "completed",
      icon: "✓",
    },
    {
      id: "m9",
      name: "Hazwaste Registration",
      status: "completed",
      icon: "✓",
    },
    {
      id: "m10",
      name: "Full Compliance",
      status: "pending",
      icon: "○",
    },
  ],
  "3": [
    {
      id: "m11",
      name: "Site Acquisition",
      status: "completed",
      icon: "✓",
    },
    {
      id: "m12",
      name: "EIA Study",
      status: "in_progress",
      icon: "⏳",
    },
    {
      id: "m13",
      name: "Permit Applications",
      status: "pending",
      icon: "○",
    },
  ],
}

// Required Actions for each project
export const requiredActions: Record<string, RequiredAction[]> = {
  "1": [
    {
      id: "a1",
      description: "Upload Waste Analysis Report",
      icon: "⚠️",
      priority: "high",
    },
    {
      id: "a2",
      description: "Complete DP Application",
      icon: "📋",
      priority: "medium",
    },
    {
      id: "a3",
      description: "Schedule Q4 Inspection",
      icon: "🔔",
      priority: "medium",
    },
  ],
  "2": [
    {
      id: "a4",
      description: "Submit Q4 SMR Report",
      icon: "📋",
      priority: "high",
    },
  ],
  "3": [
    {
      id: "a5",
      description: "Complete EIA Study",
      icon: "⚠️",
      priority: "high",
    },
    {
      id: "a6",
      description: "Prepare Initial Documents",
      icon: "📋",
      priority: "medium",
    },
  ],
}

// Quick Stats for each project
export const quickStats: Record<string, QuickStats> = {
  "1": {
    complianceRate: 85,
    avgProcessingDays: 12,
    totalFeesPaid: "₱125,000",
  },
  "2": {
    complianceRate: 92,
    avgProcessingDays: 8,
    totalFeesPaid: "₱85,000",
  },
  "3": {
    complianceRate: 0,
    avgProcessingDays: 0,
    totalFeesPaid: "₱15,000",
  },
}

// Timeline Events for each project
export const timelineEvents: Record<string, TimelineEvent[]> = {
  "1": [
    {
      id: "t1",
      date: "October 5, 2024",
      title: "PTO Renewal Application Submitted",
      description: 'Added 5 documents • Status changed to "Under Review"',
    },
    {
      id: "t2",
      date: "September 28, 2024",
      title: "Quarterly Inspection Completed",
      description: "No violations found • Certificate issued",
    },
    {
      id: "t3",
      date: "September 15, 2024",
      title: "SMR Q3 Report Submitted",
      description: "Acknowledged by EMB Region IV-A",
    },
  ],
  "2": [
    {
      id: "t4",
      date: "October 1, 2024",
      title: "Annual Hazwaste Report Filed",
      description: "Submitted to DENR • Awaiting acknowledgment",
    },
    {
      id: "t5",
      date: "September 20, 2024",
      title: "Site Inspection Passed",
      description: "All storage areas compliant",
    },
  ],
  "3": [
    {
      id: "t6",
      date: "October 3, 2024",
      title: "EIA Study Progress Update",
      description: "20% complete • Environmental baseline survey ongoing",
    },
    {
      id: "t7",
      date: "October 1, 2024",
      title: "Project Created",
      description: "Initial setup and documentation started",
    },
  ],
}
