import { cn } from "@/lib/utils"
import {
  IconCircleCheck,
  IconClock,
  IconFileText,
  IconPlus,
  IconTrash,
  IconEdit,
  IconUpload,
  IconSend,
  IconAlertCircle,
  IconFilePencil,
  IconSparkles,
  IconShield,
  IconCircle,
} from "@tabler/icons-react"
import type { PermitType } from "../projects/mock-data"

// Unified status types for all use cases
export type ApplicationStatus =
  | "approved"
  | "pending"
  | "submitted"
  | "draft"
  | "expired"
  | "completed"
  | "failed"
  | "under review"
  | "pending collection"
  | "pending treatment"
  | "treatment complete"

interface StatusBadgeProps {
  status: ApplicationStatus
  size?: "sm" | "md"
  className?: string
}

export function StatusBadge({ status, size = "md", className }: StatusBadgeProps) {
  const getStatusConfig = (status: ApplicationStatus) => {
    switch (status) {
      case "approved":
      case "completed":
      case "treatment complete":
        return {
          bg: "bg-emerald-600",
          text: "text-white",
          icon: IconCircleCheck,
        }
      case "pending":
      case "pending treatment":
        return {
          bg: "bg-amber-600",
          text: "text-white",
          icon: IconClock,
        }
      case "pending collection":
        return {
          bg: "bg-red-600",
          text: "text-white",
          icon: IconAlertCircle,
        }
      case "submitted":
      case "under review":
        return {
          bg: "bg-blue-600",
          text: "text-white",
          icon: IconFileText,
        }
      case "draft":
        return {
          bg: "bg-slate-400",
          text: "text-white",
          icon: IconFilePencil,
        }
      case "expired":
      case "failed":
        return {
          bg: "bg-red-600",
          text: "text-white",
          icon: IconAlertCircle,
        }
    }
  }

  const sizeStyles = {
    sm: "px-1.5 py-0.5 text-[10px] gap-1",
    md: "px-2 py-1 text-xs gap-1.5",
  }

  const iconSizes = {
    sm: 10,
    md: 12,
  }

  const config = getStatusConfig(status)
  const Icon = config.icon

  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded",
        config.bg,
        config.text,
        sizeStyles[size],
        className
      )}
    >
      <Icon size={iconSizes[size]} stroke={2} />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

// Application types with their Tabler icons
export type ApplicationType = PermitType

interface ApplicationBadgeProps {
  type: ApplicationType
  size?: "sm" | "md"
  className?: string
}

export function ApplicationBadge({ type, size = "md", className }: ApplicationBadgeProps) {
  const getTypeConfig = (type: PermitType) => {
    switch (type) {
      case "ECC":
        return {
          label: "ECC",
          icon: IconCircleCheck,
        }
      case "PTO":
        return {
          label: "PTO",
          icon: IconClock,
        }
      case "COC":
        return {
          label: "COC",
          icon: IconSparkles,
        }
      case "HWID":
        return {
          label: "HWID",
          icon: IconShield,
        }
      case "TSD":
        return {
          label: "TSD",
          icon: IconTrash,
        }
      case "COT":
        return {
          label: "COT",
          icon: IconFileText,
        }
      case "PTT":
        return {
          label: "PTT",
          icon: IconCircle,
        }
      case "TRC":
      default:
        return {
          label: type,
          icon: IconCircle,
        }
    }
  }

  const sizeStyles = {
    sm: "text-[10px] gap-1",
    md: "text-xs gap-1.5",
  }

  const iconSizes = {
    sm: 12,
    md: 14,
  }

  const config = getTypeConfig(type)
  const Icon = config.icon

  return (
    <span
      className={cn(
        "inline-flex items-center font-medium text-slate-600 dark:text-slate-400",
        sizeStyles[size],
        className
      )}
    >
      <Icon size={iconSizes[size]} stroke={2} />
      {config.label.toUpperCase()}
    </span>
  )
}

// Action types for activity feed
export type ActionType = "created" | "updated" | "deleted" | "uploaded" | "submitted" | "approved"

interface ActionBadgeProps {
  action: ActionType
  size?: "sm" | "md"
  className?: string
}

export function ActionBadge({ action, size = "sm", className }: ActionBadgeProps) {
  const getActionConfig = (action: ActionType) => {
    switch (action) {
      case "created":
        return {
          label: "Created",
          icon: IconPlus,
        }
      case "updated":
        return {
          label: "Updated",
          icon: IconEdit,
        }
      case "deleted":
        return {
          label: "Deleted",
          icon: IconTrash,
        }
      case "uploaded":
        return {
          label: "Uploaded",
          icon: IconUpload,
        }
      case "submitted":
        return {
          label: "Submitted",
          icon: IconSend,
        }
      case "approved":
        return {
          label: "Approved",
          icon: IconCircleCheck,
        }
    }
  }

  const sizeStyles = {
    sm: "text-[10px] gap-0.5 px-1.5 py-0.5",
    md: "text-xs gap-1 px-2 py-1",
  }

  const iconSizes = {
    sm: 10,
    md: 12,
  }

  const config = getActionConfig(action)
  const Icon = config.icon

  return (
    <span
      className={cn(
        "inline-flex items-center font-medium text-slate-500 bg-slate-50 rounded border border-slate-200",
        sizeStyles[size],
        className
      )}
    >
      <Icon size={iconSizes[size]} stroke={2} />
      {config.label}
    </span>
  )
}

// Document lifecycle status types
export type DocumentStatusType = "ai_generated" | "under_review" | "sealed" | "edited_and_sealed"

interface DocumentStatusBadgeProps {
  status: DocumentStatusType
  size?: "xs" | "sm" | "md"
  className?: string
}

export function DocumentStatusBadge({ status, size = "xs", className }: DocumentStatusBadgeProps) {
  const getDocumentStatusConfig = (status: DocumentStatusType) => {
    switch (status) {
      case "ai_generated":
        return {
          label: "AI-Generated",
          bg: "bg-blue-50",
          text: "text-blue-700",
          icon: IconSparkles,
          showSecondIcon: false,
        }
      case "under_review":
        return {
          label: "Under Review",
          bg: "bg-amber-50",
          text: "text-amber-700",
          icon: IconClock,
          showSecondIcon: false,
        }
      case "sealed":
        return {
          label: "Sealed & Signed",
          bg: "bg-emerald-50",
          text: "text-emerald-700",
          icon: IconShield,
          showSecondIcon: false,
        }
      case "edited_and_sealed":
        return {
          label: "Edited + Sealed",
          bg: "bg-purple-50",
          text: "text-purple-700",
          icon: IconEdit,
          secondIcon: IconShield,
          showSecondIcon: true,
        }
    }
  }

  const sizeStyles = {
    xs: "px-1.5 py-0.5 text-[10px] gap-1",
    sm: "px-2 py-1 text-[11px] gap-1",
    md: "px-2 py-1 text-xs gap-1.5",
  }

  const iconSizes = {
    xs: 10,
    sm: 11,
    md: 12,
  }

  const config = getDocumentStatusConfig(status)
  const Icon = config.icon

  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded",
        config.bg,
        config.text,
        sizeStyles[size],
        className
      )}
    >
      <Icon size={iconSizes[size]} stroke={2} />
      {config.showSecondIcon && config.secondIcon && (
        <config.secondIcon size={iconSizes[size]} stroke={2} />
      )}
      {config.label}
    </span>
  )
}

// Utility Functions

/**
 * Get status indicator symbol for minimal displays
 */
export function getStatusIndicator(status: ApplicationStatus): string {
  switch (status) {
    case "approved":
    case "completed":
    case "treatment complete":
      return "✓"
    case "pending":
    case "pending treatment":
      return "○"
    case "pending collection":
      return "!"
    case "submitted":
    case "under review":
      return "●"
    case "draft":
      return "·"
    case "expired":
    case "failed":
      return "!"
    default:
      return "○"
  }
}

/**
 * Get status color class
 */
export function getStatusColor(status: ApplicationStatus): string {
  switch (status) {
    case "approved":
    case "completed":
    case "treatment complete":
      return "text-emerald-600"
    case "pending":
    case "pending treatment":
      return "text-amber-600"
    case "pending collection":
      return "text-red-600"
    case "submitted":
    case "under review":
      return "text-blue-600"
    case "draft":
      return "text-slate-400"
    case "expired":
    case "failed":
      return "text-red-600"
    default:
      return "text-slate-400"
  }
}

/**
 * Compute overall project status from permits array
 */
export interface PermitForStatus {
  status: ApplicationStatus
}

export function getProjectStatus(permits: PermitForStatus[]): {
  label: string
  color: string
} {
  const hasExpired = permits.some((p) => p.status === "expired" || p.status === "failed")
  const hasPending = permits.some(
    (p) => p.status === "pending" || p.status === "submitted" || p.status === "under review"
  )
  const allApproved = permits.every((p) => p.status === "approved" || p.status === "completed")

  if (hasExpired) return { label: "Action Required", color: "text-red-600" }
  if (allApproved) return { label: "Compliant", color: "text-emerald-600" }
  if (hasPending) return { label: "In Progress", color: "text-amber-600" }
  return { label: "Draft", color: "text-slate-500" }
}
