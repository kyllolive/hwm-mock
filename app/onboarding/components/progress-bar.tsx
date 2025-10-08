"use client"

import { CheckCircle2 } from "lucide-react"

interface ProgressBarProps {
  currentStep: number
  totalSteps: number
  completedSteps: number[]
}

export function ProgressBar({ currentStep, totalSteps, completedSteps }: ProgressBarProps) {
  const progressPercentage = ((currentStep + 1) / totalSteps) * 100

  return (
    <div className="relative w-full">
      {/* Background track */}
      <div className="absolute inset-0 h-1 bg-slate-200 rounded-full" />

      {/* Progress fill */}
      <div
        className="absolute h-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500 ease-out"
        style={{ width: `${progressPercentage}%` }}
      />

      {/* Step indicators */}
      <div className="relative flex justify-between">
        {Array.from({ length: totalSteps }, (_, i) => {
          const isCompleted = completedSteps.includes(i)
          const isCurrent = i === currentStep
          const isPast = i < currentStep

          return (
            <div
              key={i}
              className="relative flex flex-col items-center"
            >
              {/* Step dot */}
              <div
                className={`
                  relative z-10 flex items-center justify-center
                  w-8 h-8 rounded-full transition-all duration-300
                  ${
                    isCompleted
                      ? "bg-emerald-500 text-white"
                      : isCurrent
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-200 scale-110"
                      : isPast
                      ? "bg-blue-500 text-white"
                      : "bg-slate-200 text-slate-400"
                  }
                `}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <span className="text-xs font-semibold">{i + 1}</span>
                )}
              </div>

              {/* Step label */}
              <span
                className={`
                  absolute top-10 text-xs whitespace-nowrap
                  ${isCurrent ? "text-blue-600 font-medium" : "text-slate-500"}
                `}
              >
                Step {i + 1}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}