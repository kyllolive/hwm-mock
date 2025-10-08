// Mock data for Permits Page

export interface PermitItem {
  id: string
  permitType: string
  project: string
  status: "In Review" | "Draft" | "Active" | "Renewal" | "Expired"
  icon: string
  dueDate?: string
  expiresDate?: string
  daysLeft?: number
}

export interface PermitSection {
  title: string
  icon: string
  permits: PermitItem[]
}

// Attention Required Permits
export const attentionRequiredPermits: PermitItem[] = [
  {
    id: "1",
    permitType: "PTO Renewal",
    project: "Batangas Plant",
    status: "In Review",
    icon: "🔄",
    dueDate: "Oct 30",
  },
  {
    id: "2",
    permitType: "Discharge",
    project: "Batangas Plant",
    status: "Draft",
    icon: "📝",
    dueDate: "---",
  },
]

// Active Permits
export const activePermits: PermitItem[] = [
  {
    id: "3",
    permitType: "ECC",
    project: "Batangas Plant",
    status: "Active",
    icon: "✅",
    expiresDate: "Dec 31, 2025",
  },
  {
    id: "4",
    permitType: "ECC",
    project: "Laguna W.",
    status: "Active",
    icon: "✅",
    expiresDate: "Jan 15, 2026",
  },
  {
    id: "5",
    permitType: "Hazwaste ID",
    project: "Batangas Plant",
    status: "Active",
    icon: "✅",
    expiresDate: "Mar 30, 2025",
  },
  {
    id: "6",
    permitType: "Hazwaste ID",
    project: "Laguna W.",
    status: "Active",
    icon: "✅",
    expiresDate: "Mar 30, 2025",
  },
]

// Upcoming Renewals
export const upcomingRenewals: PermitItem[] = [
  {
    id: "7",
    permitType: "Business",
    project: "All Projects",
    status: "Active",
    icon: "📅",
    expiresDate: "Dec 15, 2024",
    daysLeft: 68,
  },
  {
    id: "8",
    permitType: "Fire Safety",
    project: "Batangas Plant",
    status: "Active",
    icon: "📅",
    expiresDate: "Jan 20, 2025",
    daysLeft: 104,
  },
]

export const permitSections: PermitSection[] = [
  {
    title: "Attention Required",
    icon: "⚠️",
    permits: attentionRequiredPermits,
  },
  {
    title: "Active Permits",
    icon: "✅",
    permits: activePermits,
  },
  {
    title: "Upcoming Renewals (Next 90 days)",
    icon: "📅",
    permits: upcomingRenewals,
  },
]
