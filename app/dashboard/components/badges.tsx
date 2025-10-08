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
} from "@tabler/icons-react"

// Only 3 status types
export type ApplicationStatus = "approved" | "pending" | "submitted"

interface StatusBadgeProps {
  status: ApplicationStatus
  size?: "sm" | "md"
  className?: string
}

export function StatusBadge({ status, size = "md", className }: StatusBadgeProps) {
  const getStatusConfig = (status: ApplicationStatus) => {
    switch (status) {
      case "approved":
        return {
          bg: "bg-emerald-600",
          text: "text-white",
          icon: IconCircleCheck,
        }
      case "pending":
        return {
          bg: "bg-amber-600",
          text: "text-white",
          icon: IconClock,
        }
      case "submitted":
        return {
          bg: "bg-blue-600",
          text: "text-white",
          icon: IconFileText,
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
export type ApplicationType = "ecc" | "pto" | "discharge" | "hazwaste" | "hazwasteid" | "dp"

interface ApplicationBadgeProps {
  type: ApplicationType
  size?: "sm" | "md"
  className?: string
}

export function ApplicationBadge({ type, size = "md", className }: ApplicationBadgeProps) {
  const getTypeConfig = (type: ApplicationType) => {
    switch (type) {
      case "ecc":
        return {
          label: "ECC",
          icon: IconCircleCheck,
        }
      case "pto":
        return {
          label: "PTO",
          icon: IconClock,
        }
      case "discharge":
      case "dp":
        return {
          label: "Discharge",
          icon: IconFileText,
        }
      case "hazwaste":
      case "hazwasteid":
        return {
          label: "Hazwaste",
          icon: IconFileText,
        }
      default:
        return {
          label: type.toUpperCase(),
          icon: IconFileText,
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
      {config.label}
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
      default:
        return {
          label: action.charAt(0).toUpperCase() + action.slice(1),
          icon: IconFileText,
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

