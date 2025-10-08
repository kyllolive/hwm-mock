"use client"

import { useEffect, useState } from "react"
import { CheckCircle2, Cloud, CloudOff, Loader2 } from "lucide-react"

interface AutoSaveIndicatorProps {
  isSaving: boolean
  lastSaved?: Date | null
  error?: string | null
}

export function AutoSaveIndicator({ isSaving, lastSaved, error }: AutoSaveIndicatorProps) {
  const [showSaved, setShowSaved] = useState(false)

  useEffect(() => {
    if (!isSaving && lastSaved && !error) {
      setShowSaved(true)
      const timer = setTimeout(() => setShowSaved(false), 3000)
      return () => clearTimeout(timer)
    }
  }, [isSaving, lastSaved, error])

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000)

    if (diff < 60) return "Just now"
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
    return date.toLocaleDateString()
  }

  if (error) {
    return (
      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-600 rounded-full text-xs font-medium">
        <CloudOff className="w-3.5 h-3.5" />
        <span>Save failed</span>
      </div>
    )
  }

  if (isSaving) {
    return (
      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs font-medium">
        <Loader2 className="w-3.5 h-3.5 animate-spin" />
        <span>Saving...</span>
      </div>
    )
  }

  if (showSaved) {
    return (
      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-full text-xs font-medium animate-in fade-in slide-in-from-top-1">
        <CheckCircle2 className="w-3.5 h-3.5" />
        <span>Saved</span>
      </div>
    )
  }

  if (lastSaved) {
    return (
      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 text-slate-500 rounded-full text-xs">
        <Cloud className="w-3.5 h-3.5" />
        <span>Saved {formatTime(lastSaved)}</span>
      </div>
    )
  }

  return null
}