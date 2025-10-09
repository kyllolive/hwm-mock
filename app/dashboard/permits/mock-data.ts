// Mock data for Permits Page

import type { ApplicationStatus } from "@/app/dashboard/components/badges"

export type PermitType = "PTO" | "DP" | "ECC" | "Hazwaste ID" | "PCO ID" | "COC"

export interface PermitItem {
  id: string
  permitType: PermitType
  permitName: string // Full name
  projectId: string
  projectName: string
  status: ApplicationStatus
  expiresDate?: string // ISO date string
  submittedDate?: string // ISO date string
  approvedDate?: string // ISO date string
  certificateNumber?: string
  issuingOffice?: string // EMB Region
  daysUntilExpiry?: number
  requiresAction?: boolean // For attention-required permits
  actionType?: "renew" | "complete" | "upload" | "respond"
  lastUpdated?: string
}

// All Permits (Flat list - we'll filter/group in component)
export const allPermits: PermitItem[] = [
  // Batangas Plant - Project ID: 1
  {
    id: "p1",
    permitType: "PTO",
    permitName: "Permit to Operate",
    projectId: "1",
    projectName: "Batangas Plant",
    status: "under review",
    submittedDate: "2024-10-05",
    issuingOffice: "EMB Region IV-A",
    requiresAction: true,
    actionType: "upload",
    lastUpdated: "2024-10-08",
  },
  {
    id: "p2",
    permitType: "DP",
    permitName: "Discharge Permit",
    projectId: "1",
    projectName: "Batangas Plant",
    status: "draft",
    requiresAction: true,
    actionType: "complete",
    lastUpdated: "2024-10-03",
  },
  {
    id: "p3",
    permitType: "ECC",
    permitName: "Environmental Compliance Certificate",
    projectId: "1",
    projectName: "Batangas Plant",
    status: "approved",
    expiresDate: "2025-12-31",
    approvedDate: "2024-01-15",
    certificateNumber: "ECC-R4A-2401-0234",
    issuingOffice: "EMB Region IV-A",
    daysUntilExpiry: 449,
  },
  {
    id: "p4",
    permitType: "Hazwaste ID",
    permitName: "Hazardous Waste Generator ID",
    projectId: "1",
    projectName: "Batangas Plant",
    status: "approved",
    expiresDate: "2025-03-30",
    approvedDate: "2024-03-30",
    certificateNumber: "HW-R4A-2024-1532",
    issuingOffice: "EMB Region IV-A",
    daysUntilExpiry: 173,
  },
  {
    id: "p5",
    permitType: "PCO ID",
    permitName: "Pollution Control Officer ID",
    projectId: "1",
    projectName: "Batangas Plant",
    status: "approved",
    expiresDate: "2025-06-15",
    approvedDate: "2024-06-15",
    certificateNumber: "PCO-R4A-2024-0876",
    issuingOffice: "EMB Region IV-A",
    daysUntilExpiry: 250,
  },

  // Laguna Warehouse - Project ID: 2
  {
    id: "p6",
    permitType: "PTO",
    permitName: "Permit to Operate",
    projectId: "2",
    projectName: "Laguna Warehouse",
    status: "approved",
    expiresDate: "2025-03-15",
    approvedDate: "2024-03-15",
    certificateNumber: "PTO-R4A-2024-0891",
    issuingOffice: "EMB Region IV-A",
    daysUntilExpiry: 158,
    requiresAction: true,
    actionType: "renew",
  },
  {
    id: "p7",
    permitType: "DP",
    permitName: "Discharge Permit",
    projectId: "2",
    projectName: "Laguna Warehouse",
    status: "approved",
    expiresDate: "2025-03-15",
    approvedDate: "2024-03-15",
    certificateNumber: "DP-R4A-2024-0892",
    issuingOffice: "EMB Region IV-A",
    daysUntilExpiry: 158,
    requiresAction: true,
    actionType: "renew",
  },
  {
    id: "p8",
    permitType: "Hazwaste ID",
    permitName: "Hazardous Waste Generator ID",
    projectId: "2",
    projectName: "Laguna Warehouse",
    status: "approved",
    expiresDate: "2025-06-30",
    approvedDate: "2024-06-30",
    certificateNumber: "HW-R4A-2024-1654",
    issuingOffice: "EMB Region IV-A",
    daysUntilExpiry: 265,
  },
  {
    id: "p9",
    permitType: "ECC",
    permitName: "Environmental Compliance Certificate",
    projectId: "2",
    projectName: "Laguna Warehouse",
    status: "approved",
    expiresDate: "2026-01-15",
    approvedDate: "2024-03-10",
    certificateNumber: "ECC-R4A-2403-0156",
    issuingOffice: "EMB Region IV-A",
    daysUntilExpiry: 464,
  },

  // Cavite Expansion - Project ID: 3
  {
    id: "p10",
    permitType: "ECC",
    permitName: "Environmental Compliance Certificate",
    projectId: "3",
    projectName: "Cavite Expansion",
    status: "draft",
    requiresAction: true,
    actionType: "complete",
    lastUpdated: "2024-10-01",
  },
  {
    id: "p11",
    permitType: "DP",
    permitName: "Discharge Permit",
    projectId: "3",
    projectName: "Cavite Expansion",
    status: "draft",
    requiresAction: true,
    actionType: "complete",
    lastUpdated: "2024-10-01",
  },
]

// Derived data helpers
export function getAttentionRequiredPermits(): PermitItem[] {
  return allPermits.filter((p) => p.requiresAction === true)
}

export function getActivePermits(): PermitItem[] {
  return allPermits.filter((p) => p.status === "approved")
}

export function getUpcomingRenewals(): PermitItem[] {
  return allPermits.filter(
    (p) => p.status === "approved" && p.daysUntilExpiry && p.daysUntilExpiry <= 180
  )
}

export function getPermitsByProject(projectId: string): PermitItem[] {
  return allPermits.filter((p) => p.projectId === projectId)
}

export function getPermitStats() {
  const total = allPermits.length
  const approved = allPermits.filter((p) => p.status === "approved").length
  const inReview = allPermits.filter((p) => p.status === "under review").length
  const draft = allPermits.filter((p) => p.status === "draft").length
  const expiringSoon = allPermits.filter(
    (p) => p.daysUntilExpiry && p.daysUntilExpiry <= 90
  ).length

  return {
    total,
    approved,
    inReview,
    draft,
    expiringSoon,
  }
}
