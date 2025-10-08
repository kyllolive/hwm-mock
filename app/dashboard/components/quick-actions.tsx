"use client"

import { Button } from "@/components/ui/button"
import { Plus, FileText, Calendar, MessageCircle } from "lucide-react"

export function QuickActions() {
  const actions = [
    {
      label: "New Project",
      icon: Plus,
      description: "Start a new compliance project",
      shortcut: "⌘N",
      color: "hover:bg-blue-50 hover:border-blue-200"
    },
    {
      label: "Generate Permit",
      icon: FileText,
      description: "Create permit application",
      shortcut: "⌘P",
      color: "hover:bg-emerald-50 hover:border-emerald-200"
    },
    {
      label: "Schedule",
      icon: Calendar,
      description: "Book consultation",
      shortcut: "⌘K",
      color: "hover:bg-purple-50 hover:border-purple-200"
    },
    {
      label: "Support",
      icon: MessageCircle,
      description: "Get help from experts",
      shortcut: "⌘H",
      color: "hover:bg-amber-50 hover:border-amber-200"
    },
  ]

  return (
    <div className="space-y-3">
      <h2 className="text-sm font-medium text-slate-700 px-1">Quick Actions</h2>
      <div className="space-y-1.5">
        {actions.map((action, index) => {
          const Icon = action.icon
          return (
            <button
              key={index}
              className="group relative flex items-center gap-3 w-full px-3 py-3 bg-white border border-slate-200 rounded-lg transition-all duration-150 hover:border-slate-300 hover:shadow-sm active:scale-[0.98]"
            >
              {/* Icon container */}
              <div className="flex items-center justify-center w-7 h-7 rounded-md bg-slate-100 text-slate-600 group-hover:bg-slate-200 transition-colors">
                <Icon className="w-4 h-4" strokeWidth={2} />
              </div>

              {/* Label and description */}
              <div className="flex-1 text-left">
                <div className="text-sm font-medium text-slate-900">
                  {action.label}
                </div>
                <div className="text-[11px] text-slate-500">
                  {action.description}
                </div>
              </div>

              {/* Shortcut badge */}
              <span className="text-[10px] font-mono text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                {action.shortcut}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}