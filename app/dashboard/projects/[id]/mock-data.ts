// Mock data for Project Detail Page

export interface ProjectDetail {
  id: string
  name: string
  icon: string
  type: string
  region: string
  psicCode: string
  address: string
  createdDate: string
  progress: number
  // Additional profile fields for waste management
  managingHead?: string
  contactNumber?: string
  natureOfBusiness?: string
  city?: string
  barangay?: string
  streetAddress?: string
  hazardousWasteRef?: string
  permitToTransportRef?: string
}

// Waste Management Data Types
export type WasteLogStatus = "pending collection" | "pending treatment" | "treatment complete"

export interface WasteLog {
  id: string
  referenceNumber: string
  volume: number // in m³
  collectedBy: string
  dateCollected?: string
  treatedDate?: string
  status: WasteLogStatus
}

export interface WasteChartDataPoint {
  month: string
  antibiotics: number // percentage
  veterinaryPhyto: number // percentage
  others: number // percentage
}

// Application/Permit statuses
export type ApplicationStatus =
  | "not_started"
  | "generating_docs"
  | "docs_ready"
  | "submitted_to_denr"
  | "under_review"
  | "approved"
  | "renewal_due"
  | "expired"

// Generated document types (what the AI can create)
export type GeneratedDocType = "engineers_report" | "plumbing_layout" | "sketch_plan"

export interface GeneratedDocument {
  id: string
  type: GeneratedDocType
  name: string
  status: "pending" | "generating" | "complete" | "error"
  generatedDate?: string
  fileSize?: string
  pageCount?: number
  // Paid feature: Enhanced documents
  enhanced?: boolean
  qualityScore?: number // 0-100, paid users get 90+

  // Document lifecycle metadata
  documentStatus?: "ai_generated" | "under_review" | "sealed" | "edited_and_sealed"
  originallyAIGenerated?: boolean
  editedByEngineer?: boolean

  // Sealing metadata (when applicable)
  sealedBy?: string          // "Engr. Maria Santos, PEE"
  sealedDate?: string         // "2024-10-15"
  professionalLicenseNumber?: string

  // Version tracking
  versionHistory?: Array<{
    version: number
    type: "ai_generated" | "engineer_edit" | "sealed" | "user_upload"
    date: string
    by?: string
    note?: string // Optional note for user uploads
  }>
}

// Submission tracking for paid users
export interface SubmissionDetails {
  trackingNumber: string
  submittedBy: string
  submittedDate: string
  denrOffice: string
  currentStatus: "received" | "under_review" | "approved" | "revision_needed"
  estimatedCompletionDate?: string
  lastUpdated: string
  notes?: string
  // Enhanced tracking for paid users
  completionPercentage?: number // 0-100 estimated progress
  documentsVerified?: boolean // All docs verified by system
  timelineSteps?: {
    label: string
    status: "completed" | "in_progress" | "pending"
    date?: string
  }[]
}

// Renewal information
export interface RenewalStatus {
  canRenew: boolean
  expiryDate: string
  daysUntilExpiry: number
  previousCertificateNumber?: string
}

export interface PermitDetail {
  id: string
  name: string
  permitType: string // "PTO", "DP", "ECC", "Hazwaste ID"
  description: string // Full name
  status: ApplicationStatus

  // Document generation (FREE feature)
  generatedDocuments: GeneratedDocument[]
  docsGenerationProgress: number // 0-100

  // Paid features
  requiresUpgrade: boolean // true for free users wanting to submit
  canSubmitToDENR: boolean // Only true for paid users
  submissionDetails?: SubmissionDetails

  // Paid feature: Enhanced AI documents
  enhancementTier?: "free" | "business" // Business tier gets enhanced docs
  complianceVerified?: boolean // Auto-compliance check (paid feature)

  // Signed & sealed documents (paid feature)
  needsSignedSealed: boolean
  signedSealedRequested?: boolean
  signedSealedStatus?: "pending" | "in_review" | "ready" | "delivered"
  signedSealedTurnaroundDays?: number // Estimated days for completion

  // Approval details
  certificateNumber?: string
  issuingOffice?: string
  approvedDate?: string
  validUntil?: string

  // Renewal
  renewalStatus?: RenewalStatus

  // Metadata
  lastUpdated: string
  createdDate: string
}

export interface Document {
  id: string
  name: string
  type: "ai-artifact" | "project-doc" | "reference-doc"
  fileType: "pdf" | "docx" | "xlsx" | "image"
  size: string
  uploadedDate?: string
  generatedDate?: string
  status: "complete" | "generating" | "uploaded" | "pending"
  category?: string
  usedForPermit?: string // Which permit this doc is associated with
  canRegenerate?: boolean // For AI artifacts
}

// Project Details
export const projectDetails: Record<string, ProjectDetail> = {
  "1": {
    id: "1",
    name: "River Plant Corporation",
    icon: "🏭",
    type: "Private",
    region: "Region VII",
    psicCode: "3700",
    address: "Block 12, Governor Olango Street",
    createdDate: "Jan 5, 2024",
    progress: 75,
    managingHead: "Engr. Michael Jackson De Jordan",
    contactNumber: "+63 917 567 890",
    natureOfBusiness: "Private",
    city: "Cebu City",
    barangay: "Kamputhaw",
    streetAddress: "Block 12, Governor Olango Street",
    hazardousWasteRef: "M501",
    permitToTransportRef: "PT11034567",
  },
  "2": {
    id: "2",
    name: "Laguna Warehouse",
    icon: "🏢",
    type: "Storage Facility",
    region: "Region IV-A",
    psicCode: "5210",
    address: "Calamba City, Laguna",
    createdDate: "Mar 10, 2024",
    progress: 66,
  },
  "3": {
    id: "3",
    name: "Cavite Expansion",
    icon: "🏗️",
    type: "Future Manufacturing Site",
    region: "Region IV-A",
    psicCode: "4100",
    address: "General Trias, Cavite",
    createdDate: "Oct 1, 2024",
    progress: 10,
  },
}

// Permits for each project
// Simulating FREE user for Project 1, PAID user for Project 2, FREE user for Project 3
export const projectPermits: Record<string, PermitDetail[]> = {
  // Project 1: Batangas Plant (FREE USER)
  "1": [
    {
      id: "p1",
      name: "DP",
      permitType: "DP",
      description: "Discharge Permit",
      status: "docs_ready",
      generatedDocuments: [
        {
          id: "doc1",
          type: "engineers_report",
          name: "Engineer's Report - Discharge Permit",
          status: "complete",
          generatedDate: "2024-10-08",
          fileSize: "2.4 MB",
          pageCount: 12,
          documentStatus: "ai_generated",
          originallyAIGenerated: true,
          editedByEngineer: false,
        },
        {
          id: "doc2",
          type: "plumbing_layout",
          name: "Plumbing & Drainage Layout",
          status: "complete",
          generatedDate: "2024-10-08",
          fileSize: "1.8 MB",
          pageCount: 3,
          documentStatus: "ai_generated",
          originallyAIGenerated: true,
          editedByEngineer: false,
        },
        {
          id: "doc3",
          type: "sketch_plan",
          name: "Sketch Plan",
          status: "complete",
          generatedDate: "2024-10-08",
          fileSize: "1.2 MB",
          pageCount: 2,
          documentStatus: "ai_generated",
          originallyAIGenerated: true,
          editedByEngineer: false,
        },
      ],
      docsGenerationProgress: 100,
      requiresUpgrade: true, // FREE USER - show paywall
      canSubmitToDENR: false,
      needsSignedSealed: true,
      lastUpdated: "2024-10-08",
      createdDate: "2024-10-05",
    },
    {
      id: "p2",
      name: "PTO",
      permitType: "PTO",
      description: "Permit to Operate",
      status: "generating_docs",
      generatedDocuments: [
        {
          id: "doc4",
          type: "engineers_report",
          name: "Engineer's Report - PTO",
          status: "complete",
          generatedDate: "2024-10-09",
          fileSize: "3.1 MB",
          pageCount: 15,
          documentStatus: "ai_generated",
          originallyAIGenerated: true,
          editedByEngineer: false,
        },
        {
          id: "doc5",
          type: "plumbing_layout",
          name: "Plumbing & Drainage Layout",
          status: "generating",
        },
        {
          id: "doc6",
          type: "sketch_plan",
          name: "Sketch Plan",
          status: "pending",
        },
      ],
      docsGenerationProgress: 33,
      requiresUpgrade: false,
      canSubmitToDENR: false,
      needsSignedSealed: true,
      lastUpdated: "2024-10-09",
      createdDate: "2024-10-09",
    },
    {
      id: "p3",
      name: "Hazwaste ID",
      permitType: "Hazwaste ID",
      description: "Hazardous Waste Generator ID",
      status: "not_started",
      generatedDocuments: [],
      docsGenerationProgress: 0,
      requiresUpgrade: false,
      canSubmitToDENR: false,
      needsSignedSealed: true,
      lastUpdated: "2024-10-01",
      createdDate: "2024-10-01",
    },
  ],

  // Project 2: Laguna Warehouse (PAID USER)
  "2": [
    {
      id: "p4",
      name: "PTO",
      permitType: "PTO",
      description: "Permit to Operate",
      status: "renewal_due",
      generatedDocuments: [],
      docsGenerationProgress: 0,
      requiresUpgrade: false,
      canSubmitToDENR: true, // PAID USER
      needsSignedSealed: false,
      certificateNumber: "PTO-R4A-2024-0891",
      issuingOffice: "EMB Region IV-A",
      approvedDate: "2024-03-15",
      validUntil: "2025-03-15",
      renewalStatus: {
        canRenew: true,
        expiryDate: "2025-03-15",
        daysUntilExpiry: 158,
        previousCertificateNumber: "PTO-R4A-2024-0891",
      },
      lastUpdated: "2024-03-15",
      createdDate: "2024-02-01",
    },
    {
      id: "p5",
      name: "DP",
      permitType: "DP",
      description: "Discharge Permit",
      status: "submitted_to_denr",
      generatedDocuments: [
        {
          id: "doc7",
          type: "engineers_report",
          name: "Engineer's Report - Discharge Permit",
          status: "complete",
          generatedDate: "2024-09-20",
          fileSize: "2.8 MB",
          pageCount: 14,
          enhanced: true,
          qualityScore: 95,
          // This document was edited by engineer and then sealed
          documentStatus: "edited_and_sealed",
          originallyAIGenerated: true,
          editedByEngineer: true,
          sealedBy: "Engr. Maria Santos, PEE",
          sealedDate: "2024-09-23",
          professionalLicenseNumber: "PRC-123456",
          versionHistory: [
            {
              version: 1,
              type: "ai_generated",
              date: "2024-09-20",
            },
            {
              version: 2,
              type: "engineer_edit",
              date: "2024-09-22",
              by: "Engr. Maria Santos, PEE",
            },
            {
              version: 3,
              type: "sealed",
              date: "2024-09-23",
              by: "Engr. Maria Santos, PEE",
            },
          ],
        },
        {
          id: "doc8",
          type: "plumbing_layout",
          name: "Plumbing & Drainage Layout",
          status: "complete",
          generatedDate: "2024-09-20",
          fileSize: "2.1 MB",
          pageCount: 4,
          enhanced: true,
          qualityScore: 92,
          // This document was sealed without edits
          documentStatus: "sealed",
          originallyAIGenerated: true,
          editedByEngineer: false,
          sealedBy: "Engr. Juan Dela Cruz, PE",
          sealedDate: "2024-09-23",
          professionalLicenseNumber: "PRC-789012",
          versionHistory: [
            {
              version: 1,
              type: "ai_generated",
              date: "2024-09-20",
            },
            {
              version: 2,
              type: "sealed",
              date: "2024-09-23",
              by: "Engr. Juan Dela Cruz, PE",
            },
          ],
        },
        {
          id: "doc9",
          type: "sketch_plan",
          name: "Sketch Plan",
          status: "complete",
          generatedDate: "2024-09-20",
          fileSize: "1.5 MB",
          pageCount: 2,
          enhanced: true,
          qualityScore: 94,
          // This document has been replaced by user upload
          documentStatus: "sealed",
          originallyAIGenerated: true,
          editedByEngineer: false,
          sealedBy: "User Upload",
          sealedDate: "2024-09-25",
          versionHistory: [
            {
              version: 1,
              type: "ai_generated",
              date: "2024-09-20",
            },
            {
              version: 2,
              type: "sealed",
              date: "2024-09-23",
              by: "Engr. Juan Dela Cruz, PE",
            },
            {
              version: 3,
              type: "user_upload",
              date: "2024-09-25",
              by: "John Doe",
              note: "Updated with client-requested revisions",
            },
          ],
        },
      ],
      docsGenerationProgress: 100,
      requiresUpgrade: false,
      canSubmitToDENR: true,
      enhancementTier: "business",
      complianceVerified: true,
      submissionDetails: {
        trackingNumber: "DP-2024-R4A-09245",
        submittedBy: "EnvAI System",
        submittedDate: "2024-09-25",
        denrOffice: "EMB Region IV-A - Calamba Office",
        currentStatus: "under_review",
        estimatedCompletionDate: "2024-11-25",
        lastUpdated: "2024-10-08",
        notes: "Application is currently under technical review. All documents verified.",
        completionPercentage: 65,
        documentsVerified: true,
        timelineSteps: [
          {
            label: "Submitted to DENR",
            status: "completed",
            date: "2024-09-25",
          },
          {
            label: "Documents Verified",
            status: "completed",
            date: "2024-09-28",
          },
          {
            label: "Technical Review",
            status: "in_progress",
            date: "2024-10-02",
          },
          {
            label: "Final Approval",
            status: "pending",
          },
        ],
      },
      needsSignedSealed: true,
      signedSealedRequested: true,
      signedSealedStatus: "delivered",
      signedSealedTurnaroundDays: 3,
      lastUpdated: "2024-10-08",
      createdDate: "2024-09-15",
    },
    {
      id: "p6",
      name: "ECC",
      permitType: "ECC",
      description: "Environmental Compliance Certificate",
      status: "docs_ready",
      generatedDocuments: [
        {
          id: "doc10",
          type: "engineers_report",
          name: "Engineer's Report - ECC",
          status: "complete",
          generatedDate: "2024-10-05",
          fileSize: "4.2 MB",
          pageCount: 20,
          enhanced: true,
          qualityScore: 97,
          // This document is under professional review for sealing
          documentStatus: "under_review",
          originallyAIGenerated: true,
          editedByEngineer: false,
        },
        {
          id: "doc11",
          type: "plumbing_layout",
          name: "Plumbing & Drainage Layout",
          status: "complete",
          generatedDate: "2024-10-05",
          fileSize: "2.5 MB",
          pageCount: 5,
          enhanced: true,
          qualityScore: 93,
          // This document is still AI-generated, not yet submitted for sealing
          documentStatus: "ai_generated",
          originallyAIGenerated: true,
          editedByEngineer: false,
        },
        {
          id: "doc12",
          type: "sketch_plan",
          name: "Sketch Plan",
          status: "complete",
          generatedDate: "2024-10-05",
          fileSize: "1.8 MB",
          pageCount: 3,
          enhanced: true,
          qualityScore: 95,
          // This document is still AI-generated, not yet submitted for sealing
          documentStatus: "ai_generated",
          originallyAIGenerated: true,
          editedByEngineer: false,
        },
      ],
      docsGenerationProgress: 100,
      requiresUpgrade: false,
      canSubmitToDENR: true, // PAID USER - can submit
      enhancementTier: "business",
      complianceVerified: true,
      needsSignedSealed: true,
      signedSealedRequested: true, // Requested for Engineer's Report
      signedSealedStatus: "in_review", // Currently being reviewed by engineer
      signedSealedTurnaroundDays: 3,
      lastUpdated: "2024-10-05",
      createdDate: "2024-10-01",
    },
    {
      id: "p7",
      name: "Hazwaste ID",
      permitType: "Hazwaste ID",
      description: "Hazardous Waste Generator ID",
      status: "docs_ready",
      generatedDocuments: [
        {
          id: "doc13",
          type: "engineers_report",
          name: "Engineer's Report - Hazwaste ID",
          status: "complete",
          generatedDate: "2024-10-09",
          fileSize: "3.5 MB",
          pageCount: 18,
          enhanced: true, // Enhanced document
          qualityScore: 94,
        },
        {
          id: "doc14",
          type: "plumbing_layout",
          name: "Waste Management Layout",
          status: "complete",
          generatedDate: "2024-10-09",
          fileSize: "2.2 MB",
          pageCount: 4,
          enhanced: false, // Unenhanced - can be enhanced individually
        },
        {
          id: "doc15",
          type: "sketch_plan",
          name: "Facility Sketch Plan",
          status: "complete",
          generatedDate: "2024-10-09",
          fileSize: "1.6 MB",
          pageCount: 2,
          enhanced: false, // Unenhanced - can be enhanced individually
        },
      ],
      docsGenerationProgress: 100,
      requiresUpgrade: false,
      canSubmitToDENR: true, // PAID USER - can request enhancements
      enhancementTier: "business", // Has business plan, mixed enhancement state
      complianceVerified: false, // Partial compliance (not all docs enhanced)
      needsSignedSealed: true,
      signedSealedRequested: false,
      signedSealedTurnaroundDays: 3,
      lastUpdated: "2024-10-09",
      createdDate: "2024-10-07",
    },
  ],

  // Project 3: Cavite Expansion (FREE USER)
  "3": [
    {
      id: "p7",
      name: "DP",
      permitType: "DP",
      description: "Discharge Permit",
      status: "not_started",
      generatedDocuments: [],
      docsGenerationProgress: 0,
      requiresUpgrade: false,
      canSubmitToDENR: false,
      needsSignedSealed: true,
      lastUpdated: "2024-10-01",
      createdDate: "2024-10-01",
    },
    {
      id: "p8",
      name: "PTO",
      permitType: "PTO",
      description: "Permit to Operate",
      status: "not_started",
      generatedDocuments: [],
      docsGenerationProgress: 0,
      requiresUpgrade: false,
      canSubmitToDENR: false,
      needsSignedSealed: true,
      lastUpdated: "2024-10-01",
      createdDate: "2024-10-01",
    },
  ],
}

// Documents for each project
export const projectDocuments: Record<string, Document[]> = {
  "1": [
    // AI-Generated Artifacts
    {
      id: "doc1",
      name: "Engineer's Report - Discharge Permit",
      type: "ai-artifact",
      fileType: "pdf",
      size: "2.4 MB",
      generatedDate: "Oct 8, 2024",
      status: "complete",
      category: "Reports",
      usedForPermit: "Discharge Permit",
      canRegenerate: true,
    },
    {
      id: "doc2",
      name: "Waste Characterization Study",
      type: "ai-artifact",
      fileType: "pdf",
      size: "1.8 MB",
      generatedDate: "Oct 7, 2024",
      status: "complete",
      category: "Technical Reports",
      usedForPermit: "Discharge Permit",
      canRegenerate: true,
    },
    {
      id: "doc3",
      name: "Environmental Management Plan",
      type: "ai-artifact",
      fileType: "docx",
      size: "856 KB",
      generatedDate: "Oct 6, 2024",
      status: "complete",
      category: "Plans",
      usedForPermit: "PTO",
      canRegenerate: true,
    },
    // Project Documents (User Uploads)
    {
      id: "doc4",
      name: "Business Permit 2024",
      type: "project-doc",
      fileType: "pdf",
      size: "1.2 MB",
      uploadedDate: "Jan 10, 2024",
      status: "uploaded",
      category: "Legal Documents",
    },
    {
      id: "doc5",
      name: "Land Title Certificate",
      type: "project-doc",
      fileType: "pdf",
      size: "3.1 MB",
      uploadedDate: "Jan 10, 2024",
      status: "uploaded",
      category: "Legal Documents",
    },
    {
      id: "doc6",
      name: "Site Photos - Facility Layout",
      type: "project-doc",
      fileType: "image",
      size: "15.3 MB",
      uploadedDate: "Jan 15, 2024",
      status: "uploaded",
      category: "Photos",
    },
    {
      id: "doc7",
      name: "Equipment List & Specifications",
      type: "project-doc",
      fileType: "xlsx",
      size: "245 KB",
      uploadedDate: "Feb 1, 2024",
      status: "uploaded",
      category: "Technical Data",
    },
    // Reference Documents (For Auto-Generation)
    {
      id: "doc8",
      name: "DENR DAO 2021-19 Guidelines",
      type: "reference-doc",
      fileType: "pdf",
      size: "4.2 MB",
      uploadedDate: "Jan 5, 2024",
      status: "uploaded",
      category: "Regulations",
    },
    {
      id: "doc9",
      name: "EMB Form Templates",
      type: "reference-doc",
      fileType: "pdf",
      size: "890 KB",
      uploadedDate: "Jan 5, 2024",
      status: "uploaded",
      category: "Templates",
    },
    {
      id: "doc10",
      name: "Previous PTO Application (2023)",
      type: "reference-doc",
      fileType: "pdf",
      size: "5.6 MB",
      uploadedDate: "Jan 5, 2024",
      status: "uploaded",
      category: "Reference Materials",
    },
  ],
  "2": [
    // AI-Generated Artifacts
    {
      id: "doc11",
      name: "Hazwaste Management Plan",
      type: "ai-artifact",
      fileType: "pdf",
      size: "1.9 MB",
      generatedDate: "Mar 12, 2024",
      status: "complete",
      category: "Plans",
      usedForPermit: "Hazwaste ID",
      canRegenerate: true,
    },
    // Project Documents
    {
      id: "doc12",
      name: "Business Permit 2024",
      type: "project-doc",
      fileType: "pdf",
      size: "1.1 MB",
      uploadedDate: "Mar 10, 2024",
      status: "uploaded",
      category: "Legal Documents",
    },
    {
      id: "doc13",
      name: "Warehouse Floor Plan",
      type: "project-doc",
      fileType: "pdf",
      size: "2.3 MB",
      uploadedDate: "Mar 11, 2024",
      status: "uploaded",
      category: "Technical Drawings",
    },
  ],
  "3": [
    // Project Documents
    {
      id: "doc14",
      name: "Land Acquisition Documents",
      type: "project-doc",
      fileType: "pdf",
      size: "4.5 MB",
      uploadedDate: "Oct 1, 2024",
      status: "uploaded",
      category: "Legal Documents",
    },
    {
      id: "doc15",
      name: "Preliminary Site Survey",
      type: "project-doc",
      fileType: "pdf",
      size: "3.2 MB",
      uploadedDate: "Oct 2, 2024",
      status: "uploaded",
      category: "Technical Reports",
    },
  ],
}

// Waste Logs for each project
export const projectWasteLogs: Record<string, WasteLog[]> = {
  "1": [
    {
      id: "log1",
      referenceNumber: "REF003",
      volume: 100,
      collectedBy: "EZ Haulers Inc.",
      dateCollected: undefined,
      treatedDate: undefined,
      status: "pending collection",
    },
    {
      id: "log2",
      referenceNumber: "REF002",
      volume: 150,
      collectedBy: "EZ Haulers Inc.",
      dateCollected: "11/11/2025",
      treatedDate: undefined,
      status: "pending treatment",
    },
    {
      id: "log3",
      referenceNumber: "REF001",
      volume: 67,
      collectedBy: "EZ Haulers Inc.",
      dateCollected: "11/01/2025",
      treatedDate: "11/05/2025",
      status: "treatment complete",
    },
  ],
  "2": [],
  "3": [],
}

// Waste Breakdown Chart Data for each project
export const projectWasteChartData: Record<string, WasteChartDataPoint[]> = {
  "1": [
    { month: "Jan", antibiotics: 0, veterinaryPhyto: 0, others: 0 },
    { month: "Feb", antibiotics: 0, veterinaryPhyto: 0, others: 0 },
    { month: "Mar", antibiotics: 0, veterinaryPhyto: 0, others: 0 },
    { month: "Apr", antibiotics: 0, veterinaryPhyto: 0, others: 0 },
    { month: "May", antibiotics: 35, veterinaryPhyto: 38, others: 0 },
    { month: "Jun", antibiotics: 40, veterinaryPhyto: 45, others: 20 },
    { month: "Jul", antibiotics: 90, veterinaryPhyto: 0, others: 0 },
    { month: "Aug", antibiotics: 45, veterinaryPhyto: 0, others: 0 },
    { month: "Sep", antibiotics: 0, veterinaryPhyto: 0, others: 0 },
    { month: "Oct", antibiotics: 0, veterinaryPhyto: 0, others: 0 },
    { month: "Nov", antibiotics: 0, veterinaryPhyto: 0, others: 0 },
    { month: "Dec", antibiotics: 0, veterinaryPhyto: 0, others: 0 },
  ],
  "2": [],
  "3": [],
}
