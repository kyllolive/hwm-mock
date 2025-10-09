import { ActionType } from "@/app/dashboard/components/badges"

export interface ApplicationActivity {
  id: string
  type: ActionType
  title: string
  description: string
  timestamp: string
  user?: string
  metadata?: Record<string, any>
}

// Mock activity data for different permits
export const permitActivities: Record<string, ApplicationActivity[]> = {
  // Project 1 - Permit p1 (DP - docs ready, FREE USER)
  p1: [
    {
      id: "a1",
      type: "created",
      title: "Application Created",
      description: "Discharge Permit application was initialized",
      timestamp: "2024-10-05T09:00:00Z",
      user: "System",
    },
    {
      id: "a2",
      type: "uploaded",
      title: "Document Generated",
      description: "Engineer's Report - Discharge Permit was generated",
      timestamp: "2024-10-08T10:30:00Z",
      user: "AI System",
      metadata: { documentName: "Engineer's Report", fileSize: "2.4 MB" },
    },
    {
      id: "a3",
      type: "uploaded",
      title: "Document Generated",
      description: "Plumbing & Drainage Layout was generated",
      timestamp: "2024-10-08T10:45:00Z",
      user: "AI System",
      metadata: { documentName: "Plumbing & Drainage Layout", fileSize: "1.8 MB" },
    },
    {
      id: "a4",
      type: "uploaded",
      title: "Document Generated",
      description: "Sketch Plan was generated",
      timestamp: "2024-10-08T11:00:00Z",
      user: "AI System",
      metadata: { documentName: "Sketch Plan", fileSize: "1.2 MB" },
    },
    {
      id: "a5",
      type: "uploaded",
      title: "Supporting Document Uploaded",
      description: "Business Permit 2024 was uploaded",
      timestamp: "2024-10-01T14:20:00Z",
      user: "Juan Dela Cruz",
    },
    {
      id: "a6",
      type: "uploaded",
      title: "Supporting Document Uploaded",
      description: "Land Title Certificate was uploaded",
      timestamp: "2024-10-01T14:25:00Z",
      user: "Juan Dela Cruz",
    },
  ],

  // Project 1 - Permit p2 (PTO - generating)
  p2: [
    {
      id: "a7",
      type: "created",
      title: "Application Created",
      description: "Permit to Operate application was initialized",
      timestamp: "2024-10-09T08:00:00Z",
      user: "System",
    },
    {
      id: "a8",
      type: "uploaded",
      title: "Document Generated",
      description: "Engineer's Report - PTO was generated",
      timestamp: "2024-10-09T09:30:00Z",
      user: "AI System",
      metadata: { documentName: "Engineer's Report", fileSize: "3.1 MB" },
    },
  ],

  // Project 2 - Permit p4 (PTO - renewal due, PAID USER)
  p4: [
    {
      id: "a9",
      type: "created",
      title: "Application Created",
      description: "Permit to Operate application was initialized",
      timestamp: "2024-02-01T10:00:00Z",
      user: "System",
    },
    {
      id: "a10",
      type: "submitted",
      title: "Application Submitted",
      description: "Application submitted to EMB Region IV-A",
      timestamp: "2024-02-15T11:30:00Z",
      user: "Maria Santos",
    },
    {
      id: "a11",
      type: "approved",
      title: "Permit Approved",
      description: "PTO-R4A-2024-0891 was approved",
      timestamp: "2024-03-15T15:45:00Z",
      user: "EMB Region IV-A",
    },
  ],

  // Project 2 - Permit p5 (DP - submitted, PAID USER)
  p5: [
    {
      id: "a12",
      type: "created",
      title: "Application Created",
      description: "Discharge Permit application was initialized",
      timestamp: "2024-09-15T09:00:00Z",
      user: "System",
    },
    {
      id: "a13",
      type: "uploaded",
      title: "Enhanced Document Generated",
      description: "Engineer's Report - Discharge Permit was generated with enhancements",
      timestamp: "2024-09-20T10:00:00Z",
      user: "AI System",
      metadata: { documentName: "Engineer's Report", fileSize: "2.8 MB", qualityScore: 95 },
    },
    {
      id: "a14",
      type: "uploaded",
      title: "Enhanced Document Generated",
      description: "Plumbing & Drainage Layout was generated with enhancements",
      timestamp: "2024-09-20T10:15:00Z",
      user: "AI System",
      metadata: { documentName: "Plumbing Layout", fileSize: "2.1 MB", qualityScore: 92 },
    },
    {
      id: "a15",
      type: "uploaded",
      title: "Enhanced Document Generated",
      description: "Sketch Plan was generated with enhancements",
      timestamp: "2024-09-20T10:30:00Z",
      user: "AI System",
      metadata: { documentName: "Sketch Plan", fileSize: "1.5 MB", qualityScore: 94 },
    },
    {
      id: "a16",
      type: "approved",
      title: "Documents Verified",
      description: "All documents passed compliance verification",
      timestamp: "2024-09-22T14:00:00Z",
      user: "EnvAI System",
    },
    {
      id: "a17",
      type: "submitted",
      title: "Signed & Sealed Requested",
      description: "Professional signed & sealed documents requested",
      timestamp: "2024-09-23T11:00:00Z",
      user: "Maria Santos",
    },
    {
      id: "a18",
      type: "approved",
      title: "Documents Sealed",
      description: "Documents professionally signed and sealed by licensed engineer",
      timestamp: "2024-09-24T16:30:00Z",
      user: "Eng. Roberto Cruz, PRC",
    },
    {
      id: "a19",
      type: "submitted",
      title: "Application Submitted to DENR",
      description: "Application submitted to EMB Region IV-A - Calamba Office",
      timestamp: "2024-09-25T09:00:00Z",
      user: "EnvAI System",
      metadata: { trackingNumber: "DP-2024-R4A-09245" },
    },
    {
      id: "a20",
      type: "approved",
      title: "Documents Verified by DENR",
      description: "DENR verified all submitted documents",
      timestamp: "2024-09-28T10:30:00Z",
      user: "EMB Region IV-A",
    },
    {
      id: "a21",
      type: "updated",
      title: "Technical Review Started",
      description: "Application entered technical review phase",
      timestamp: "2024-10-02T08:00:00Z",
      user: "EMB Region IV-A",
    },
    {
      id: "a22",
      type: "updated",
      title: "Progress Update",
      description: "Application is currently under technical review (65% complete)",
      timestamp: "2024-10-08T14:00:00Z",
      user: "EMB Region IV-A",
    },
  ],

  // Project 2 - Permit p6 (ECC - docs ready, PAID USER)
  p6: [
    {
      id: "a23",
      type: "created",
      title: "Application Created",
      description: "Environmental Compliance Certificate application was initialized",
      timestamp: "2024-10-01T09:00:00Z",
      user: "System",
    },
    {
      id: "a24",
      type: "uploaded",
      title: "Enhanced Document Generated",
      description: "Engineer's Report - ECC was generated with enhancements",
      timestamp: "2024-10-05T10:00:00Z",
      user: "AI System",
      metadata: { documentName: "Engineer's Report", fileSize: "4.2 MB", qualityScore: 97 },
    },
    {
      id: "a25",
      type: "uploaded",
      title: "Enhanced Document Generated",
      description: "Plumbing & Drainage Layout was generated with enhancements",
      timestamp: "2024-10-05T10:20:00Z",
      user: "AI System",
      metadata: { documentName: "Plumbing Layout", fileSize: "2.5 MB", qualityScore: 93 },
    },
    {
      id: "a26",
      type: "uploaded",
      title: "Enhanced Document Generated",
      description: "Sketch Plan was generated with enhancements",
      timestamp: "2024-10-05T10:40:00Z",
      user: "AI System",
      metadata: { documentName: "Sketch Plan", fileSize: "1.8 MB", qualityScore: 95 },
    },
    {
      id: "a27",
      type: "approved",
      title: "Documents Verified",
      description: "All documents passed compliance verification",
      timestamp: "2024-10-05T15:00:00Z",
      user: "EnvAI System",
    },
  ],

  // Project 2 - Permit p7 (Hazwaste ID - docs ready, mixed enhancement)
  p7: [
    {
      id: "a28",
      type: "created",
      title: "Application Created",
      description: "Hazardous Waste Generator ID application was initialized",
      timestamp: "2024-10-07T09:00:00Z",
      user: "System",
    },
    {
      id: "a29",
      type: "uploaded",
      title: "Enhanced Document Generated",
      description: "Engineer's Report - Hazwaste ID was generated with enhancements",
      timestamp: "2024-10-09T10:00:00Z",
      user: "AI System",
      metadata: { documentName: "Engineer's Report", fileSize: "3.5 MB", qualityScore: 94 },
    },
    {
      id: "a30",
      type: "uploaded",
      title: "Document Generated",
      description: "Waste Management Layout was generated",
      timestamp: "2024-10-09T10:20:00Z",
      user: "AI System",
      metadata: { documentName: "Waste Management Layout", fileSize: "2.2 MB" },
    },
    {
      id: "a31",
      type: "uploaded",
      title: "Document Generated",
      description: "Facility Sketch Plan was generated",
      timestamp: "2024-10-09T10:35:00Z",
      user: "AI System",
      metadata: { documentName: "Facility Sketch Plan", fileSize: "1.6 MB" },
    },
  ],
}
