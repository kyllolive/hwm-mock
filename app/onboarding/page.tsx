"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Form } from "@/components/ui/form"
import { CompanyInfoStep } from "./components/company-info-step"
import { ProjectInfoStep } from "./components/project-info-step"
import { ContactInfoStep } from "./components/contact-info-step"
import { OptionalInfoStep } from "./components/optional-info-step"
import { ReviewStep } from "./components/review-step"
import { useRouter } from "next/navigation"

// Form validation schema
const formSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  companyAddress: z.string().min(5, "Company address is required"),
  projectName: z.string().min(2, "Project name is required"),
  projectAddress: z.string().min(5, "Project address is required"),
  natureOfBusiness: z.string().min(2, "Nature of business is required"),
  ownerProponent: z.string().min(2, "Owner/Proponent name is required"),
  contactName: z.string().min(2, "Contact name is required"),
  contactPhone: z.string().min(7, "Valid phone number is required"),
  contactEmail: z.string().email("Valid email address is required"),
  managingHeadEmail: z.string().email("Valid email is required").optional().or(z.literal("")),
  managingHeadContact: z.string().optional(),
  pcoEmail: z.string().email("Valid email is required").optional().or(z.literal("")),
  pcoContact: z.string().optional(),
})

export type OnboardingFormData = z.infer<typeof formSchema>

const steps = [
  { id: 1, name: "Company Info", description: "Basic company details" },
  { id: 2, name: "Project Details", description: "Project information" },
  { id: 3, name: "Contact Person", description: "Primary contact" },
  { id: 4, name: "Additional Contacts", description: "Optional contacts" },
  { id: 5, name: "Review", description: "Review and submit" },
]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const router = useRouter()

  const form = useForm<OnboardingFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyName: "",
      companyAddress: "",
      projectName: "",
      projectAddress: "",
      natureOfBusiness: "",
      ownerProponent: "",
      contactName: "",
      contactPhone: "",
      contactEmail: "",
      managingHeadEmail: "",
      managingHeadContact: "",
      pcoEmail: "",
      pcoContact: "",
    },
    mode: "onChange",
  })

  const onSubmit = async (data: OnboardingFormData) => {
    // Mock submission - store in localStorage for now
    console.log("Form submitted:", data)
    localStorage.setItem("onboardingData", JSON.stringify(data))

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Redirect to projects page or success page
    alert("Project onboarding completed successfully!")
    router.push("/projects")
  }

  const nextStep = async () => {
    let fieldsToValidate: (keyof OnboardingFormData)[] = []

    switch (currentStep) {
      case 0:
        fieldsToValidate = ["companyName", "companyAddress"]
        break
      case 1:
        fieldsToValidate = ["projectName", "projectAddress", "natureOfBusiness", "ownerProponent"]
        break
      case 2:
        fieldsToValidate = ["contactName", "contactPhone", "contactEmail"]
        break
      case 3:
        // Optional fields - no validation needed
        setCurrentStep(currentStep + 1)
        return
      default:
        break
    }

    const isValid = await form.trigger(fieldsToValidate)
    if (isValid) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    setCurrentStep(currentStep - 1)
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <CompanyInfoStep form={form} />
      case 1:
        return <ProjectInfoStep form={form} />
      case 2:
        return <ContactInfoStep form={form} />
      case 3:
        return <OptionalInfoStep form={form} />
      case 4:
        return <ReviewStep formData={form.getValues()} />
      default:
        return null
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-3">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <span>EnvAI</span>
        </div>
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">Project Onboarding</h1>
        <p className="text-gray-600">Set up your DENR application document set</p>
      </div>

      {/* Progress Steps */}
      <div className="relative">
        <div className="flex justify-between items-center">
          {steps.map((step, index) => (
            <div key={step.id} className="flex flex-col items-center flex-1 relative">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                  index < currentStep
                    ? "bg-blue-600 border-blue-600 text-white"
                    : index === currentStep
                      ? "bg-white border-blue-600 text-blue-600"
                      : "bg-white border-gray-300 text-gray-400"
                }`}
              >
                {index < currentStep ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <span className="text-sm font-medium">{step.id}</span>
                )}
              </div>
              <div className="mt-2 text-center hidden sm:block">
                <p
                  className={`text-xs font-medium ${index <= currentStep ? "text-gray-900" : "text-gray-500"}`}
                >
                  {step.name}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`absolute top-5 left-1/2 w-full h-0.5 -z-10 ${
                    index < currentStep ? "bg-blue-600" : "bg-gray-300"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {renderStep()}

            {/* Navigation Buttons */}
            <div className="flex gap-4 pt-6 border-t border-gray-200">
              {currentStep > 0 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  className="flex-1 h-11 font-medium"
                >
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                  Back
                </Button>
              )}

              {currentStep < steps.length - 1 ? (
                <Button
                  type="button"
                  onClick={nextStep}
                  className={`flex-1 h-11 font-medium bg-blue-600 hover:bg-blue-700 ${currentStep === 0 ? "w-full" : ""}`}
                >
                  Continue
                  <svg
                    className="w-4 h-4 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Button>
              ) : (
                <Button
                  type="submit"
                  className="flex-1 h-11 font-medium bg-blue-600 hover:bg-blue-700"
                  disabled={form.formState.isSubmitting}
                >
                  {form.formState.isSubmitting ? "Submitting..." : "Submit Application"}
                </Button>
              )}
            </div>
          </form>
        </Form>
      </div>

      {/* Help Text */}
      <div className="text-center text-sm text-gray-500">
        <p>
          Need help? Contact our support team at{" "}
          <a href="mailto:support@envai.com" className="text-blue-600 hover:underline">
            support@envai.com
          </a>
        </p>
      </div>
    </div>
  )
}
