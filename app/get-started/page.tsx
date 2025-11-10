"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import { GetStartedModal } from "./components/get-started-modal"
import { Badge } from "@/components/ui/badge"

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
      "For legal advice, please seek the assistance of an attorney. HWMS is not your attorney, nor are its employees. HWMS provides access to software and self-help materials.",
  },
  {
    title: "Terms & Privacy",
    description: "You agree to the HWMS Terms of Service and accept HWMS's Privacy Policy.",
  },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const isDevelopment = process.env.NEXT_PUBLIC_NODE_ENV === "development"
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

  const allStepsUnderstood =
    watch("step0") && watch("step1") && watch("step2") && watch("step3") && watch("step4")

  const handleUnderstand = () => {
    setValue(currentStepKey, true)
    // Automatically advance to next step if not on the last step
    if (currentStep < onboardingSteps.length - 1) {
      setTimeout(() => {
        setCurrentStep(currentStep + 1)
      }, 300)
    }
  }

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const currentStepData = onboardingSteps[currentStep]

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50">
      <div className="w-full max-w-3xl">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-slate-600">Juan Dela Cruz</p>
          {isDevelopment && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push("/dashboard")}
              className="text-xs"
            >
              Skip to Dashboard
            </Button>
          )}
        </div>

        <div className="flex items-center gap-3 mb-6">
          <h1 className="text-2xl font-light text-slate-900">{currentStepData.title}</h1>
          {isDevelopment && (
            <Badge
              variant="outline"
              className="bg-yellow-50 text-yellow-700 border-yellow-200 text-xs"
            >
              DEV MODE
            </Badge>
          )}
        </div>

        <div className="bg-white rounded-lg border border-slate-200 p-6 mb-6">
          <div className="mb-6">
            <div className="flex items-center justify-center gap-8 mb-6">
              <div className="w-44 h-32 border border-slate-300 rounded-sm bg-white flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col p-3">
                  <div className="bg-blue-500 h-6 w-full mb-2 rounded-sm"></div>
                  <div className="space-y-1.5 flex-1">
                    <div className="bg-white h-4 w-full rounded-sm border border-slate-200"></div>
                    <div className="bg-blue-400 h-6 w-full rounded-sm"></div>
                    <div className="bg-white h-4 w-full rounded-sm border border-slate-200"></div>
                    <div className="bg-white h-4 w-full rounded-sm border border-slate-200"></div>
                  </div>
                </div>
              </div>

              <div className="w-44 h-32 border border-slate-300 rounded-sm bg-white flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-white flex flex-col p-3 justify-start">
                  {/* Simulate document */}
                  <div className="space-y-1">
                    <div className="bg-blue-500 h-2 w-3/4 rounded-sm"></div>
                    <div className="bg-slate-300 h-1 w-full rounded-sm"></div>
                    <div className="bg-slate-300 h-1 w-full rounded-sm"></div>
                    <div className="bg-slate-300 h-1 w-5/6 rounded-sm"></div>
                    <div className="h-2"></div>
                    <div className="bg-slate-300 h-1 w-full rounded-sm"></div>
                    <div className="bg-slate-300 h-1 w-full rounded-sm"></div>
                    <div className="bg-slate-300 h-1 w-4/5 rounded-sm"></div>
                    <div className="h-2"></div>
                    <div className="bg-slate-300 h-1 w-full rounded-sm"></div>
                    <div className="bg-blue-400 h-1 w-2/3 rounded-sm"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-slate-600 text-center leading-relaxed text-sm max-w-2xl mx-auto">
              {currentStepData.description}
            </p>
          </div>

          {/* I Understand Button */}
          {!isStepUnderstood && (
            <div className="flex justify-center">
              <Button onClick={handleUnderstand} className="py-2 px-6 font-medium transition-all">
                I Understand
              </Button>
            </div>
          )}
        </div>

        <div className="flex items-center justify-center gap-8 mb-6">
          <Button
            onClick={handlePrevious}
            disabled={currentStep === 0 || !isStepUnderstood}
            size="icon"
            variant="ghost"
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
          <span className="text-slate-500 text-sm font-normal">
            {currentStep + 1}/{onboardingSteps.length}
          </span>
          <Button
            onClick={handleNext}
            disabled={!isStepUnderstood}
            size="icon"
            aria-label="Next step"
            variant="ghost"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Button>
        </div>
        <div className="flex gap-4">
          <Button
            onClick={handlePrevious}
            disabled={currentStep === 0}
            variant="outline"
            className="flex-1 py-2 px-6 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button
                disabled={!allStepsUnderstood}
                className="flex-1 py-2 px-6 bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-blue-600"
              >
                Get Started
              </Button>
            </DialogTrigger>
            <GetStartedModal />
          </Dialog>
        </div>
      </div>
    </div>
  )
}
