"use client"

import Link from "next/link"
import { MapPin, MoreVertical, User, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProjectListItem } from "../mock-data"
import {
  getStatusIndicator,
  getStatusColor,
  getProjectStatus,
  type ApplicationStatus,
} from "@/app/dashboard/components/badges"
import {
  Item,
  ItemMedia,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemActions,
  ItemFooter,
} from "@/components/ui/item"

interface ProjectListItemProps {
  project: ProjectListItem
}

export function ProjectListItemCard({ project }: ProjectListItemProps) {
  const projectStatus = getProjectStatus(project.permits)
  const isDevelopment = process.env.NEXT_PUBLIC_NODE_ENV === "development"

  return (
    <Item variant="outline" className="hover:border-slate-300 hover:shadow-sm transition-all relative" asChild>
      <Link href={`/dashboard/projects/${project.id}`}>
        {/* Development Mode Tier Badge */}
        {isDevelopment && (
          <div className="absolute top-2 right-2 z-10">
            <span
              className={`px-1.5 py-0.5 text-[9px] font-semibold rounded border ${
                project.tier === "free"
                  ? "bg-yellow-50 border-yellow-200 text-yellow-700"
                  : "bg-blue-50 border-blue-200 text-blue-700"
              }`}
            >
              {project.tier.toUpperCase()}
            </span>
          </div>
        )}

        {/* Avatar */}
        <ItemMedia variant="icon" className="size-10 rounded-md bg-slate-900 text-white">
          <span className="text-sm font-medium">{project.initials}</span>
        </ItemMedia>

        {/* Main Content */}
        <ItemContent>
          <ItemTitle className="text-slate-900">{project.projectName}</ItemTitle>
          <ItemDescription className="flex items-center gap-1 text-slate-500">
            <MapPin className="w-3 h-3 flex-shrink-0" />
            <span className="truncate">{project.address}</span>
          </ItemDescription>
        </ItemContent>

        {/* Actions */}
        <ItemActions>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 opacity-0 group-hover/item:opacity-100"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
            }}
          >
            <MoreVertical className="w-4 h-4" />
          </Button>
        </ItemActions>

        {/* Footer with Permits, PCO, Status, Last Updated */}
        <ItemFooter className="flex-col items-start gap-2">
          {/* Permits Row */}
          <div className="flex items-center gap-2 flex-wrap">
            {project.permits.map((permit, idx) => (
              <div
                key={idx}
                className="flex items-center gap-1 px-2 py-1 bg-slate-50 border border-slate-200 rounded text-[11px]"
              >
                <span className="font-medium text-slate-700">{permit.type}</span>
                <span className={`${getStatusColor(permit.status as ApplicationStatus)}`}>
                  {getStatusIndicator(permit.status as ApplicationStatus)}
                </span>
              </div>
            ))}
          </div>

          {/* Bottom Info Row */}
          <div className="flex items-center justify-between w-full gap-2 text-xs">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-slate-500">
                <User className="w-3 h-3 flex-shrink-0" />
                <span className="truncate">PCO: {project.pco}</span>
              </div>
              <div className="flex items-center gap-1 text-slate-400">
                <Clock className="w-3 h-3 flex-shrink-0" />
                <span>Updated {project.lastUpdated}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className={`font-medium ${projectStatus.color}`}>{projectStatus.label}</span>
            </div>
          </div>
        </ItemFooter>
      </Link>
    </Item>
  )
}
