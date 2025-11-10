// Mock data for Projects Page (DENR Permit Projects)

import type { ApplicationStatus } from "@/app/dashboard/components/badges"

export type PermitType =
  | "PTO"
  | "DP"
  | "ECC"
  | "Hazwaste ID"
  | "COC"
  | "HWID"
  | "TSD"
  | "COT"
  | "PTT"
  | "TRC"
export type PermitStatus = ApplicationStatus

export interface Permit {
  type: PermitType
  status: PermitStatus
  expiryDate?: string // For approved permits
}

export interface ProjectListItem {
  id: string
  projectName: string // Business/facility name
  initials: string // Letter avatar
  address: string // Full address or city/region
  contactPerson: string
  contactPhone: string
  pco: string // Pollution Control Officer name
  pcoEmail: string
  permits: Permit[] // Array of permits for this project
  projectType: string // e.g., "Manufacturing Facility", "Warehouse", etc.
  lastUpdated: string // Relative time
  createdDate: string
  tier: "free" | "paid" // Project tier (for development testing)
}

export const projectsList: ProjectListItem[] = [
  {
    id: "1",
    projectName: "ABC Manufacturing Corp.",
    initials: "AM",
    address: "Brgy. Pinamucan, Batangas City, Batangas",
    contactPerson: "Juan dela Cruz",
    contactPhone: "+63 917 123 4567",
    pco: "Maria Santos",
    pcoEmail: "maria.santos@abcmfg.com",
    permits: [
      { type: "TSD", status: "approved", expiryDate: "Dec 2025" },
      { type: "HWID", status: "pending" },
    ],
    projectType: "Manufacturing Facility",
    lastUpdated: "2h ago",
    createdDate: "Jan 5, 2024",
    tier: "free",
  },
  {
    id: "2",
    projectName: "Laguna Distribution Center",
    initials: "LD",
    address: "Calamba City, Laguna",
    contactPerson: "Pedro Reyes",
    contactPhone: "+63 918 987 6543",
    pco: "Anna Lim",
    pcoEmail: "anna.lim@lagunadc.ph",
    permits: [
      { type: "COT", status: "approved", expiryDate: "Mar 2026" },
      { type: "HWID", status: "approved", expiryDate: "Jun 2025" },
    ],
    projectType: "Storage & Distribution Facility",
    lastUpdated: "1d ago",
    createdDate: "Mar 10, 2024",
    tier: "paid",
  },
  {
    id: "3",
    projectName: "Cavite Industrial Park - Phase 2",
    initials: "CI",
    address: "General Trias, Cavite",
    contactPerson: "Sofia Martinez",
    contactPhone: "+63 919 555 1234",
    pco: "Roberto Cruz",
    pcoEmail: "roberto.cruz@caviteip.com",
    permits: [
      { type: "TSD", status: "submitted" },
      { type: "HWID", status: "draft" },
    ],
    projectType: "Industrial Development",
    lastUpdated: "3d ago",
    createdDate: "Oct 1, 2024",
    tier: "free",
  },
  {
    id: "4",
    projectName: "GreenTech Recycling Facility",
    initials: "GT",
    address: "Tanauan City, Batangas",
    contactPerson: "Michael Tan",
    contactPhone: "+63 920 444 7890",
    pco: "Lisa Wong",
    pcoEmail: "lisa.wong@greentech.ph",
    permits: [
      { type: "TSD", status: "approved", expiryDate: "Sep 2025" },
      { type: "HWID", status: "approved", expiryDate: "Sep 2025" },
      { type: "TRC", status: "approved", expiryDate: "Sep 2025" },
      { type: "PTT", status: "pending" },
    ],
    projectType: "Recycling & Waste Management",
    lastUpdated: "5h ago",
    createdDate: "Feb 15, 2024",
    tier: "paid",
  },
]

export const projectsLimits = {
  current: 2,
  total: 3,
  tier: "free",
}
