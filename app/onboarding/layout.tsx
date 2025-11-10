"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { useOnboardingStore } from "@/lib/store/onboarding-store"

const sections = [
  {
    id: "information",
    name: "Enter Information",
    href: "/onboarding",
    description: "Project details and contact info",
  },
  {
    id: "documents",
    name: "Supporting Documents",
    href: "/onboarding/documents",
    description: "Required certificates and IDs",
  },
  {
    id: "review",
    name: "Review & Submit",
    href: "/onboarding/review",
    description: "Final review and submission",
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
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <svg
                className="w-5 h-5 text-slate-700"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <h1 className="text-base font-semibold text-slate-900">HWMS</h1>
            </div>
            <div className="text-sm text-slate-600">DENR Application — Standard Permit</div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex px-8 py-10 gap-10">
        {/* Left Sidebar Navigation */}
        <div className="w-64 flex-shrink-0">
          <nav className="space-y-0 sticky top-10">
            {sections.map((section, index) => {
              const isActive = index === currentIndex
              const isCompleted = completedSections[section.id as keyof typeof completedSections]
              const isAccessible =
                index === 0 ||
                completedSections[sections[index - 1].id as keyof typeof completedSections]

              return (
                <Link
                  key={section.id}
                  href={isAccessible ? section.href : "#"}
                  className={`
                    flex items-start gap-3 py-4 transition-all relative
                    ${isAccessible ? "cursor-pointer" : "cursor-not-allowed"}
                  `}
                >
                  {/* Step indicator and connecting line container */}
                  <div className="relative flex flex-col items-center">
                    {/* Circle indicator */}
                    <div
                      className={`
                        w-2 h-2 rounded-full flex-shrink-0 mt-1.5
                        ${
                          isActive
                            ? "bg-blue-600 ring-4 ring-blue-100"
                            : isCompleted
                              ? "bg-blue-600"
                              : "bg-gray-300"
                        }
                      `}
                    />
                    {/* Connecting line */}
                    {index < sections.length - 1 && (
                      <div
                        className={`
                          w-px flex-1 mt-1 mb-1
                          ${isCompleted ? "bg-blue-600" : "bg-gray-300"}
                        `}
                        style={{ minHeight: "32px" }}
                      />
                    )}
                  </div>

                  {/* Text content */}
                  <div className="flex-1 pb-1">
                    <div
                      className={`
                        text-sm font-medium
                        ${
                          isActive
                            ? "text-blue-600"
                            : isAccessible
                              ? "text-slate-900"
                              : "text-slate-400"
                        }
                      `}
                    >
                      {section.name}
                    </div>
                  </div>
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </div>
  )
}
