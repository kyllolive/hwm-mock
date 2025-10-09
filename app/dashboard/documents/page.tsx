"use client"

import { DocumentsHeader } from "./components/documents-header"
import { DocumentsTable } from "./components/documents-table"
import { QuickStats } from "./components/quick-stats"
import { Button } from "@/components/ui/button"
import { Upload } from "lucide-react"

// Enhanced mock data with file metadata
const mockDocuments = [
  {
    id: "1",
    name: "ECC_2024.pdf",
    extension: "pdf",
    type: "Certificate",
    project: "Batangas Plant",
    uploadedDate: "2024-02-28T10:30:00Z",
    size: "2.4 MB",
    uploadedBy: "Maria Santos",
  },
  {
    id: "2",
    name: "PTO_Application.pdf",
    extension: "pdf",
    type: "Application",
    project: "Batangas Plant",
    uploadedDate: "2024-10-05T14:20:00Z",
    size: "1.8 MB",
    uploadedBy: "Juan dela Cruz",
  },
  {
    id: "3",
    name: "SMR_Q3_2024.xlsx",
    extension: "xlsx",
    type: "Report",
    project: "All Projects",
    uploadedDate: "2024-07-15T09:00:00Z",
    size: "456 KB",
    uploadedBy: "Pedro Reyes",
  },
  {
    id: "4",
    name: "Site_Plan.dwg",
    extension: "dwg",
    type: "Technical",
    project: "Laguna Warehouse",
    uploadedDate: "2024-01-10T16:45:00Z",
    size: "12.3 MB",
    uploadedBy: "Sofia Martinez",
  },
  {
    id: "5",
    name: "EIA_Report.pdf",
    extension: "pdf",
    type: "Assessment",
    project: "Batangas Plant",
    uploadedDate: "2024-01-08T11:15:00Z",
    size: "5.7 MB",
    uploadedBy: "Michael Tan",
  },
  {
    id: "6",
    name: "Lab_Results.pdf",
    extension: "pdf",
    type: "Analysis",
    project: "Batangas Plant",
    uploadedDate: "2024-09-20T13:30:00Z",
    size: "890 KB",
    uploadedBy: "Lisa Wong",
  },
  {
    id: "7",
    name: "Hazwaste_ID.pdf",
    extension: "pdf",
    type: "Certificate",
    project: "Laguna Warehouse",
    uploadedDate: "2024-03-15T08:00:00Z",
    size: "1.2 MB",
    uploadedBy: "Anna Lim",
  },
  {
    id: "8",
    name: "DP_Draft.docx",
    extension: "docx",
    type: "Draft",
    project: "Batangas Plant",
    uploadedDate: "2024-10-05T15:00:00Z",
    size: "234 KB",
    uploadedBy: "Roberto Cruz",
  },
]

export default function DocumentsPage() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header with Stats */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">Documents</h1>
              <p className="text-sm text-slate-500 mt-1">
                Manage all your environmental compliance documents
              </p>
            </div>
            <Button className="gap-2">
              <Upload className="w-4 h-4" />
              Upload Document
            </Button>
          </div>

          {/* Stats Bar */}
          <QuickStats />
        </div>

        {/* Search & Filters */}
        <DocumentsHeader />

        {/* Documents List */}
        <DocumentsTable documents={mockDocuments} />
      </div>
    </div>
  )
}
