"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { useOnboardingStore } from "@/lib/store/onboarding-store"
import { FileText, CheckCircle2, ChevronRight } from "lucide-react"

const sections = [
  {
    id: "information",
    name: "Enter Information",
    href: "/onboarding",
    description: "Project details and contact info",
    icon: FileText,
  },
  {
    id: "documents",
    name: "Upload Documents",
    href: "/onboarding/documents",
    description: "Required certificates and IDs",
    icon: FileText,
  },
  {
    id: "review",
    name: "Review & Submit",
    href: "/onboarding/review",
    description: "Final review and submission",
    icon: CheckCircle2,
  },
] as const

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const completedSections = useOnboardingStore((state) => state.completedSections)

  const getCurrentSectionIndex = () => {
    if (pathname === "/onboarding") return 0
    if (pathname?.startsWith("/onboarding/documents")) return 1
    if (pathname?.startsWith("/onboarding/review")) return 2
    return 0
  }

  const currentIndex = getCurrentSectionIndex()

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex flex-col">
      {/* Modern Top Navigation Bar */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Title */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <FileText className="w-4 h-4 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-slate-900">EnvAI</h1>
                <p className="text-xs text-slate-500">DENR Permit Application</p>
              </div>
            </div>

            {/* Progress Steps */}
            <nav className="hidden md:flex items-center gap-2">
              {sections.map((section, index) => {
                const Icon = section.icon
                const isActive = index === currentIndex
                const isCompleted = completedSections[section.id as keyof typeof completedSections]
                const isAccessible = index === 0 || completedSections[sections[index - 1].id as keyof typeof completedSections]

                return (
                  <div key={section.id} className="flex items-center">
                    <Link
                      href={isAccessible ? section.href : "#"}
                      className={`
                        flex items-center gap-2 px-4 py-2 rounded-lg transition-all
                        ${isAccessible ? "cursor-pointer" : "cursor-not-allowed opacity-50"}
                        ${
                          isActive
                            ? "bg-blue-50 text-blue-600"
                            : isCompleted
                            ? "text-emerald-600 hover:bg-slate-50"
                            : "text-slate-500 hover:bg-slate-50"
                        }
                      `}
                    >
                      <div
                        className={`
                          w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium
                          ${
                            isActive
                              ? "bg-blue-600 text-white"
                              : isCompleted
                              ? "bg-emerald-100 text-emerald-600"
                              : "bg-slate-100 text-slate-500"
                          }
                        `}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          index + 1
                        )}
                      </div>
                      <span className="font-medium text-sm">{section.name}</span>
                    </Link>

                    {index < sections.length - 1 && (
                      <ChevronRight className="w-4 h-4 text-slate-300 mx-2" />
                    )}
                  </div>
                )
              })}
            </nav>

            {/* Progress Percentage */}
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs text-slate-500">Progress</p>
                <p className="text-sm font-semibold text-slate-900">
                  {Math.round((Object.values(completedSections).filter(Boolean).length / 3) * 100)}%
                </p>
              </div>
              <div className="w-12 h-12 relative">
                <svg className="w-12 h-12 -rotate-90">
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                    className="text-slate-200"
                  />
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray={`${(Object.values(completedSections).filter(Boolean).length / 3) * 126} 126`}
                    className="text-blue-600 transition-all duration-500"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Progress Bar */}
        <div className="md:hidden px-6 pb-3">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>{sections[currentIndex].name}</span>
            <span>Step {currentIndex + 1} of 3</span>
          </div>
          <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500"
              style={{ width: `${((currentIndex + 1) / 3) * 100}%` }}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  )
}