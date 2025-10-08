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
      <h2 className="text-sm font-medium text-slate-700">Quick Actions</h2>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action, index) => {
          const Icon = action.icon
          return (
            <button
              key={index}
              className={`group relative flex flex-col items-center justify-center p-6 bg-white rounded-xl border border-slate-200 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 ${action.color}`}
            >
              {/* Shortcut badge */}
              <span className="absolute top-2 right-2 text-[10px] font-mono text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                {action.shortcut}
              </span>

              {/* Icon */}
              <Icon className="w-5 h-5 text-slate-600 group-hover:text-slate-900 transition-colors mb-2" />

              {/* Label */}
              <span className="text-sm font-medium text-slate-900">
                {action.label}
              </span>

              {/* Description - shows on hover */}
              <span className="text-xs text-slate-500 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                {action.description}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}