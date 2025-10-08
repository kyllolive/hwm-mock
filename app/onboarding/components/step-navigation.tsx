"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface StepNavigationProps {
  currentStep: number
  totalSteps: number
  onNext: () => void
  onPrevious: () => void
  isNextDisabled?: boolean
  isPreviousDisabled?: boolean
  nextLabel?: string
  previousLabel?: string
  isSubmitting?: boolean
}

export function StepNavigation({
  currentStep,
  totalSteps,
  onNext,
  onPrevious,
  isNextDisabled = false,
  isPreviousDisabled = false,
  nextLabel,
  previousLabel = "Back",
  isSubmitting = false,
}: StepNavigationProps) {
  const isFirstStep = currentStep === 0
  const isLastStep = currentStep === totalSteps - 1

  // Dynamic next button label
  const getNextLabel = () => {
    if (nextLabel) return nextLabel
    if (isSubmitting) return "Saving..."
    if (isLastStep) return "Continue to Documents"
    return "Continue"
  }

  return (
    <div className="flex items-center justify-between pt-8">
      {/* Previous Button */}
      <Button
        type="button"
        variant="outline"
        onClick={onPrevious}
        disabled={isFirstStep || isPreviousDisabled}
        className={`
          group relative overflow-hidden
          ${isFirstStep ? "invisible" : "visible"}
        `}
      >
        <ChevronLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
        {previousLabel}
      </Button>

      {/* Step Counter */}
      <div className="flex items-center gap-1.5">
        {Array.from({ length: totalSteps }, (_, i) => (
          <div
            key={i}
            className={`
              h-1.5 rounded-full transition-all duration-300
              ${
                i === currentStep
                  ? "w-8 bg-blue-600"
                  : i < currentStep
                  ? "w-1.5 bg-blue-400"
                  : "w-1.5 bg-slate-200"
              }
            `}
          />
        ))}
      </div>

      {/* Next Button */}
      <Button
        type="submit"
        onClick={onNext}
        disabled={isNextDisabled || isSubmitting}
        className="group relative overflow-hidden bg-blue-600 hover:bg-blue-700"
      >
        {getNextLabel()}
        {!isLastStep && (
          <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        )}
      </Button>
    </div>
  )
}