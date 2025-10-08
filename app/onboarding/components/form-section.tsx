"use client"

import { ReactNode } from "react"
import { ChevronDown } from "lucide-react"

interface FormSectionProps {
  title: string
  description?: string
  icon?: ReactNode
  children: ReactNode
  isCollapsible?: boolean
  isCollapsed?: boolean
  onToggleCollapse?: () => void
  badge?: ReactNode
}

export function FormSection({
  title,
  description,
  icon,
  children,
  isCollapsible = false,
  isCollapsed = false,
  onToggleCollapse,
  badge,
}: FormSectionProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden transition-all duration-300 hover:shadow-sm">
      {/* Section Header */}
      <div
        className={`
          px-6 py-4 border-b border-slate-100
          ${isCollapsible ? "cursor-pointer select-none" : ""}
        `}
        onClick={isCollapsible ? onToggleCollapse : undefined}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            {icon && (
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center flex-shrink-0">
                {icon}
              </div>
            )}
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-medium text-slate-900">{title}</h2>
                {badge}
              </div>
              {description && (
                <p className="text-sm text-slate-500 mt-0.5">{description}</p>
              )}
            </div>
          </div>
          {isCollapsible && (
            <button
              className={`
                p-1 rounded-lg hover:bg-slate-100 transition-all duration-200
                ${isCollapsed ? "" : "rotate-180"}
              `}
            >
              <ChevronDown className="w-5 h-5 text-slate-400" />
            </button>
          )}
        </div>
      </div>

      {/* Section Content */}
      <div
        className={`
          transition-all duration-300 ease-in-out
          ${isCollapsed ? "max-h-0 overflow-hidden" : "max-h-[2000px]"}
        `}
      >
        <div className="p-6 space-y-6">{children}</div>
      </div>
    </div>
  )
}