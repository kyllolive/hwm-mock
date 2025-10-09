"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item"
import { Badge } from "@/components/ui/badge"
import { ChevronRight, ExternalLink, Clock, AlertCircle, CheckCircle2, FileText } from "lucide-react"
import { PermitItem as PermitData } from "../mock-data"
import { getStatusColor } from "@/app/dashboard/components/badges"

interface PermitItemProps {
  permit: PermitData
}

export function PermitItem({ permit }: PermitItemProps) {
  // Format date helper
  const formatDate = (dateString?: string) => {
    if (!dateString) return null
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  }

  // Get status icon
  const getStatusIcon = () => {
    if (permit.requiresAction) {
      return <AlertCircle className="w-4 h-4 text-red-600" />
    }
    switch (permit.status) {
      case "approved":
        return <CheckCircle2 className="w-4 h-4 text-emerald-600" />
      case "under review":
        return <Clock className="w-4 h-4 text-blue-600" />
      case "draft":
        return <FileText className="w-4 h-4 text-slate-400" />
      default:
        return <FileText className="w-4 h-4 text-slate-400" />
    }
  }

  // Get urgency indicator for expiring permits
  const getExpiryDisplay = () => {
    if (!permit.daysUntilExpiry || !permit.expiresDate) return null

    const days = permit.daysUntilExpiry
    let color = "text-slate-500"
    let label = "Expires"

    if (days <= 30) {
      color = "text-red-600"
      label = "Expires in"
    } else if (days <= 90) {
      color = "text-amber-600"
      label = "Expires in"
    }

    return (
      <span className={`text-xs ${color}`}>
        {label} {days <= 90 ? `${days}d` : formatDate(permit.expiresDate)}
      </span>
    )
  }

  // Build description parts
  const descriptionParts: string[] = []

  if (permit.projectName) {
    descriptionParts.push(permit.projectName)
  }

  if (permit.certificateNumber) {
    descriptionParts.push(permit.certificateNumber)
  } else if (permit.submittedDate) {
    descriptionParts.push(`Submitted ${formatDate(permit.submittedDate)}`)
  } else if (permit.lastUpdated) {
    descriptionParts.push(`Last saved ${formatDate(permit.lastUpdated)}`)
  }

  const expiryDisplay = getExpiryDisplay()
  if (expiryDisplay) {
    descriptionParts.push("")
  }

  return (
    <Link href={`/dashboard/projects/${permit.projectId}`}>
      <Item className="group cursor-pointer">
        {/* Icon */}
        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-slate-100 flex-shrink-0">
          {getStatusIcon()}
        </div>

        {/* Content */}
        <ItemContent>
          <ItemTitle className="group-hover:text-slate-900 transition-colors flex items-center gap-2">
            {permit.permitName}
            <Badge variant="outline" className="font-normal">
              {permit.permitType}
            </Badge>
          </ItemTitle>
          <ItemDescription className="flex items-center gap-2 flex-wrap">
            {descriptionParts.slice(0, -1).map((part, idx) => (
              <span key={idx}>
                {part}
                {idx < descriptionParts.length - 2 && (
                  <span className="text-slate-400 mx-1.5">•</span>
                )}
              </span>
            ))}
            {expiryDisplay && (
              <>
                <span className="text-slate-400">•</span>
                {expiryDisplay}
              </>
            )}
          </ItemDescription>
        </ItemContent>

        {/* Actions */}
        <ItemActions>
          <ButtonGroup
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
            }}
          >
            {permit.actionType === "renew" && (
              <Button size="sm" variant="default">
                Renew
              </Button>
            )}

            {permit.actionType === "complete" && (
              <Button size="sm" variant="default">
                Continue
              </Button>
            )}

            {permit.actionType === "upload" && (
              <Button size="sm" variant="default">
                Upload Docs
              </Button>
            )}

            {permit.status === "approved" && !permit.requiresAction && (
              <Button size="sm" variant="outline">
                <ExternalLink className="w-3.5 h-3.5" />
              </Button>
            )}

            <Button size="sm" variant="ghost">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </ButtonGroup>
        </ItemActions>
      </Item>
    </Link>
  )
}
