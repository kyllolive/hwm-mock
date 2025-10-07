"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"

type OnboardingFormData = {
  step0: boolean
  step1: boolean
  step2: boolean
  step3: boolean
  step4: boolean
}

const onboardingSteps = [
  {
    title: "How to Avoid Making Mistakes",
    description:
      "Please take your time and review every piece of information you enter or that is auto-filled. Make sure you're 100% confident in its accuracy and that any auto-formatting applied was appropriate.",
  },
  {
    title: "Don't Guess",
    description:
      "When entering information, please do not make any guesses. If you are unsure about anything, please reach out for support.",
  },
  {
    title: "Legally Binding Agreements",
    description:
      "Be sure you intend to create a legally binding agreement before you sign or finalize anything. Making changes to finalized legal paperwork can be impossible or impractical, or require the assistance of an attorney.",
  },
  {
    title: "Legal Advice Disclaimer",
    description:
      "For legal advice, please seek the assistance of an attorney. Clerky is not your attorney, nor are its employees. Clerky provides access to software and self-help materials.",
  },
  {
    title: "Terms & Privacy",
    description: "You agree to the Clerky Terms of Service and accept Clerky's Privacy Policy.",
  },
]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const { watch, setValue } = useForm<OnboardingFormData>({
    defaultValues: {
      step0: false,
      step1: false,
      step2: false,
      step3: false,
      step4: false,
    },
  })

  const currentStepKey = `step${currentStep}` as keyof OnboardingFormData
  const isStepUnderstood = watch(currentStepKey)

  const handleUnderstand = () => {
    setValue(currentStepKey, true)
  }

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      // Navigate to dashboard or next page
      console.log("Onboarding complete!")
      window.location.href = "/"
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const currentStepData = onboardingSteps[currentStep]
  const isLastStep = currentStep === onboardingSteps.length - 1

  return (
    <div className="min-h-screen flex items-center justify-center  p-4 bg-slate-1 text-slate-12">
      <div className="w-full max-w-3xl">
        <div className="mb-6">
          <p className="text-sm text-gray-600">Kyle Cuizon</p>
        </div>

        <h1 className="text-3xl font-normal text-gray-900 mb-8">{currentStepData.title}</h1>

        <div className="bg-white rounded border border-gray-200 p-12 mb-8">
          <div className="mb-10">
            <div className="flex items-center justify-center gap-8 mb-8">
              <div className="w-44 h-32 border border-gray-300 rounded-sm bg-white flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col p-3">
                  <div className="bg-blue-500 h-6 w-full mb-2 rounded-sm"></div>
                  <div className="space-y-1.5 flex-1">
                    <div className="bg-white h-4 w-full rounded-sm border border-gray-200"></div>
                    <div className="bg-blue-400 h-6 w-full rounded-sm"></div>
                    <div className="bg-white h-4 w-full rounded-sm border border-gray-200"></div>
                    <div className="bg-white h-4 w-full rounded-sm border border-gray-200"></div>
                  </div>
                </div>
              </div>

              <div className="w-44 h-32 border border-gray-300 rounded-sm bg-white flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-white flex flex-col p-3 justify-start">
                  {/* Simulate document */}
                  <div className="space-y-1">
                    <div className="bg-blue-500 h-2 w-3/4 rounded-sm"></div>
                    <div className="bg-gray-300 h-1 w-full rounded-sm"></div>
                    <div className="bg-gray-300 h-1 w-full rounded-sm"></div>
                    <div className="bg-gray-300 h-1 w-5/6 rounded-sm"></div>
                    <div className="h-2"></div>
                    <div className="bg-gray-300 h-1 w-full rounded-sm"></div>
                    <div className="bg-gray-300 h-1 w-full rounded-sm"></div>
                    <div className="bg-gray-300 h-1 w-4/5 rounded-sm"></div>
                    <div className="h-2"></div>
                    <div className="bg-gray-300 h-1 w-full rounded-sm"></div>
                    <div className="bg-blue-400 h-1 w-2/3 rounded-sm"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-700 text-center leading-relaxed text-base max-w-2xl mx-auto">
              {currentStepData.description}
            </p>
          </div>

          {/* I Understand Button */}
          {!isStepUnderstood && (
            <div className="flex justify-center">
              <Button
                onClick={handleUnderstand}
                variant="destructive"
                className="py-4 px-12 font-semibold text-lg shadow-md hover:shadow-lg transition-all"
              >
                I Understand
              </Button>
            </div>
          )}
        </div>

        {isStepUnderstood && (
          <div className="flex items-center justify-center gap-3 mb-12">
            <Button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className="text-gray-400 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous step"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </Button>
            <span className="text-gray-500 text-sm font-normal">
              {currentStep + 1}/{onboardingSteps.length}
            </span>
            <Button
              onClick={handleNext}
              disabled={currentStep === onboardingSteps.length - 1}
              className="text-gray-400 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              aria-label="Next step"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Button>
          </div>
        )}
        <div className="flex gap-4">
          <Button
            onClick={handlePrevious}
            disabled={currentStep === 0}
            variant="secondary"
            className="flex-1 py-3 px-6 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium text-base disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </Button>
          <Button
            onClick={handleNext}
            disabled={!isStepUnderstood}
            className="flex-1 py-3 px-6 bg-blue-600 hover:bg-blue-700 font-medium text-base disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-blue-600"
          >
            {isLastStep ? "Get Started" : "Next"}
          </Button>
        </div>
      </div>
    </div>
  )
}
