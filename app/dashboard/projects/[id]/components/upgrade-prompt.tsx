import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sparkles, Check } from "lucide-react"

export function UpgradePrompt() {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-blue-600" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-slate-900 mb-1">
            Upgrade to submit to DENR
          </h3>
          <p className="text-xs text-slate-600 mb-3">
            Your documents are ready! Upgrade to Business plan to submit applications, request signed & sealed documents, and track your application status.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-700">
              <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
              <span>Submit to DENR</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-700">
              <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
              <span>Signed & sealed docs</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-700">
              <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
              <span>Track application status</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-700">
              <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
              <span>Priority support</span>
            </div>
          </div>

          {/* CTA */}
          <Link href="/dashboard/billing">
            <Button size="sm" className="h-8 gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              Upgrade to Business
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
