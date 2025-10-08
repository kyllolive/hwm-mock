"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import { useOnboardingStore } from "@/lib/store/onboarding-store"
import { FormSection } from "./components/form-section"
import { StepNavigation } from "./components/step-navigation"
import { AutoSaveIndicator } from "./components/auto-save-indicator"
import {
  Building2,
  Briefcase,
  User,
  Users,
  MapPin,
  Phone,
  Mail,
  FileText,
  ChevronRight,
  Info
} from "lucide-react"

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

const formSteps = [
  { id: "company", title: "Company Information", icon: Building2 },
  { id: "project", title: "Project Details", icon: Briefcase },
  { id: "contact", title: "Contact Person", icon: User },
  { id: "additional", title: "Additional Contacts", icon: Users },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [isHydrated, setIsHydrated] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [lastSaved, setLastSaved] = useState<Date | null>(null)
  const [collapsedSections, setCollapsedSections] = useState<string[]>([])

  // Get Zustand store
  const formData = useOnboardingStore((state) => state.formData)
  const updateFormData = useOnboardingStore((state) => state.updateFormData)
  const markSectionComplete = useOnboardingStore((state) => state.markSectionComplete)

  const form = useForm<OnboardingFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: formData,
    mode: "onChange",
  })

  // Handle hydration from persisted storage on mount only
  useEffect(() => {
    setIsHydrated(true)
  }, [])

  // Auto-save to Zustand store on form changes
  useEffect(() => {
    if (!isHydrated) return

    const subscription = form.watch((value) => {
      setIsSaving(true)
      updateFormData(value as Partial<OnboardingFormData>)

      // Simulate save delay
      setTimeout(() => {
        setIsSaving(false)
        setLastSaved(new Date())
      }, 500)
    })
    return () => subscription.unsubscribe()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHydrated])

  const onSubmit = async (data: OnboardingFormData) => {
    console.log("✅ Submitting form, navigating to documents...")

    // Save final data to store
    updateFormData(data)

    // Mark information section complete and navigate to documents
    markSectionComplete("information")
    router.push("/onboarding/documents")
  }

  const handleSkip = () => {
    console.log("⏭️ Skipping information step (dev mode)")
    markSectionComplete("information")
    router.push("/onboarding/documents")
  }

  const handleNextStep = () => {
    if (currentStep < formSteps.length - 1) {
      setCurrentStep(currentStep + 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const toggleSection = (sectionId: string) => {
    setCollapsedSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    )
  }

  const isDevelopment = process.env.NEXT_PUBLIC_NODE_ENV === "development"

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Company Information
        return (
          <FormSection
            title="Company Information"
            description="Enter your company's legal information"
            icon={<Building2 className="w-5 h-5 text-slate-600" />}
          >
            <FormField
              control={form.control}
              name="companyName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-slate-700">
                    Company Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Acme Environmental Solutions Inc."
                      {...field}
                      className="mt-1 border-slate-200 focus:border-blue-500 focus:ring-blue-500 hover:border-slate-300 transition-colors"
                    />
                  </FormControl>
                  <FormDescription className="text-xs text-slate-500 mt-1">
                    Enter the full legal name of your company as registered with DTI or SEC
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="companyAddress"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-slate-700">
                    Company Address
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., 123 Main Street, Barangay San Roque, Quezon City, Metro Manila"
                      {...field}
                      className="mt-1 border-slate-200 focus:border-blue-500 focus:ring-blue-500 hover:border-slate-300 transition-colors"
                    />
                  </FormControl>
                  <FormDescription className="text-xs text-slate-500 mt-1">
                    Complete business address including barangay, city, and region
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </FormSection>
        )

      case 1: // Project Details
        return (
          <FormSection
            title="Project Details"
            description="Provide information about your project or facility"
            icon={<Briefcase className="w-5 h-5 text-slate-600" />}
          >
            <FormField
              control={form.control}
              name="projectName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-slate-700">
                    Project Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Metro Manila Wastewater Treatment Facility"
                      {...field}
                      className="mt-1 border-slate-200 focus:border-blue-500 focus:ring-blue-500 hover:border-slate-300 transition-colors"
                    />
                  </FormControl>
                  <FormDescription className="text-xs text-slate-500 mt-1">
                    The official name or designation of your project or facility
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="projectAddress"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-slate-700">
                    Project Address
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Lot 5 Block 3, Industrial Park, Calamba, Laguna"
                      {...field}
                      className="mt-1 border-slate-200 focus:border-blue-500 focus:ring-blue-500 hover:border-slate-300 transition-colors"
                    />
                  </FormControl>
                  <FormDescription className="text-xs text-slate-500 mt-1">
                    Complete address where the project/facility is located
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="natureOfBusiness"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-slate-700">
                    Nature of Business
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Manufacturing - Electronics Assembly, Food Processing, Mining Operations"
                      {...field}
                      className="mt-1 border-slate-200 focus:border-blue-500 focus:ring-blue-500 hover:border-slate-300 transition-colors"
                    />
                  </FormControl>
                  <FormDescription className="text-xs text-slate-500 mt-1">
                    Describe the type of business or industrial activity conducted at this facility
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="ownerProponent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-slate-700">
                    Owner/Proponent
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Juan Dela Cruz or Acme Environmental Solutions Inc."
                      {...field}
                      className="mt-1 border-slate-200 focus:border-blue-500 focus:ring-blue-500 hover:border-slate-300 transition-colors"
                    />
                  </FormControl>
                  <FormDescription className="text-xs text-slate-500 mt-1">
                    Name of the individual or organization that owns or is proposing this project
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </FormSection>
        )

      case 2: // Contact Person
        return (
          <FormSection
            title="Primary Contact Person"
            description="Who should we contact about this application?"
            icon={<User className="w-5 h-5 text-slate-600" />}
          >
            <FormField
              control={form.control}
              name="contactName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-slate-700">
                    Full Name
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input
                        placeholder="e.g., Maria Santos"
                        {...field}
                        className="pl-10 mt-1 border-slate-200 focus:border-blue-500 focus:ring-blue-500 hover:border-slate-300 transition-colors"
                      />
                    </div>
                  </FormControl>
                  <FormDescription className="text-xs text-slate-500 mt-1">
                    Name of the person who will be the primary point of contact
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="contactPhone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-slate-700">
                    Phone Number
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input
                        placeholder="e.g., +63 917 123 4567"
                        {...field}
                        className="pl-10 mt-1 border-slate-200 focus:border-blue-500 focus:ring-blue-500 hover:border-slate-300 transition-colors"
                      />
                    </div>
                  </FormControl>
                  <FormDescription className="text-xs text-slate-500 mt-1">
                    Mobile or landline number where the contact person can be reached
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="contactEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-slate-700">
                    Email Address
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input
                        type="email"
                        placeholder="e.g., maria.santos@company.com"
                        {...field}
                        className="pl-10 mt-1 border-slate-200 focus:border-blue-500 focus:ring-blue-500 hover:border-slate-300 transition-colors"
                      />
                    </div>
                  </FormControl>
                  <FormDescription className="text-xs text-slate-500 mt-1">
                    Email address for receiving updates and official communications from DENR
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </FormSection>
        )

      case 3: // Additional Contacts
        return (
          <div className="space-y-6">
            {/* Info Banner */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-800">
                <p className="font-medium mb-1">Optional Information</p>
                <p>These contacts are not required but can help with better coordination and communication throughout the permit process.</p>
              </div>
            </div>

            {/* Managing Head Section */}
            <FormSection
              title="Managing Head"
              description="Department head or managing director"
              icon={<User className="w-5 h-5 text-slate-600" />}
              isCollapsible
              isCollapsed={collapsedSections.includes("managing-head")}
              onToggleCollapse={() => toggleSection("managing-head")}
            >
              <FormField
                control={form.control}
                name="managingHeadEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-slate-700">Email Address</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="e.g., director@company.com"
                        {...field}
                        className="mt-1 border-slate-200 focus:border-blue-500 focus:ring-blue-500 hover:border-slate-300 transition-colors"
                      />
                    </FormControl>
                    <FormDescription className="text-xs text-slate-500 mt-1">
                      Email of the department head or managing director
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="managingHeadContact"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-slate-700">Contact Number</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., +63 917 987 6543"
                        {...field}
                        className="mt-1 border-slate-200 focus:border-blue-500 focus:ring-blue-500 hover:border-slate-300 transition-colors"
                      />
                    </FormControl>
                    <FormDescription className="text-xs text-slate-500 mt-1">
                      Phone number of the managing head
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </FormSection>

            {/* PCO Section */}
            <FormSection
              title="Pollution Control Officer (PCO)"
              description="Designated environmental compliance officer"
              icon={<FileText className="w-5 h-5 text-slate-600" />}
              isCollapsible
              isCollapsed={collapsedSections.includes("pco")}
              onToggleCollapse={() => toggleSection("pco")}
            >
              <FormField
                control={form.control}
                name="pcoEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-slate-700">Email Address</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="e.g., pco@company.com"
                        {...field}
                        className="mt-1 border-slate-200 focus:border-blue-500 focus:ring-blue-500 hover:border-slate-300 transition-colors"
                      />
                    </FormControl>
                    <FormDescription className="text-xs text-slate-500 mt-1">
                      Email of the designated Pollution Control Officer
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="pcoContact"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-slate-700">Contact Number</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., +63 917 555 1234"
                        {...field}
                        className="mt-1 border-slate-200 focus:border-blue-500 focus:ring-blue-500 hover:border-slate-300 transition-colors"
                      />
                    </FormControl>
                    <FormDescription className="text-xs text-slate-500 mt-1">
                      Phone number of the PCO
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </FormSection>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Page Header */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-light text-slate-900 mb-2">Enter Information</h1>
          <p className="text-slate-500">Complete your company and project details</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex justify-between items-center relative">
            {/* Progress Line */}
            <div className="absolute left-0 right-0 top-5 h-0.5 bg-slate-200" />
            <div
              className="absolute left-0 top-5 h-0.5 bg-blue-600 transition-all duration-500"
              style={{ width: `${(currentStep / (formSteps.length - 1)) * 100}%` }}
            />

            {/* Step Indicators */}
            {formSteps.map((step, index) => {
              const Icon = step.icon
              const isActive = index === currentStep
              const isCompleted = index < currentStep

              return (
                <button
                  key={step.id}
                  onClick={() => setCurrentStep(index)}
                  className="relative z-10 flex flex-col items-center gap-2 bg-white"
                >
                  <div
                    className={`
                      w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300
                      ${
                        isActive
                          ? "bg-blue-600 text-white shadow-lg shadow-blue-200 scale-110"
                          : isCompleted
                          ? "bg-blue-600 text-white"
                          : "bg-white border-2 border-slate-200 text-slate-400"
                      }
                    `}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`
                      text-xs whitespace-nowrap transition-colors
                      ${isActive ? "text-blue-600 font-medium" : "text-slate-500"}
                    `}
                  >
                    {step.title}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Auto-save Indicator */}
        <div className="flex justify-end mb-6">
          <AutoSaveIndicator isSaving={isSaving} lastSaved={lastSaved} />
        </div>

        {/* Form Content */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {renderStepContent()}

            {/* Navigation */}
            <StepNavigation
              currentStep={currentStep}
              totalSteps={formSteps.length}
              onNext={currentStep === formSteps.length - 1 ? form.handleSubmit(onSubmit) : handleNextStep}
              onPrevious={handlePreviousStep}
              isSubmitting={form.formState.isSubmitting}
              nextLabel={currentStep === formSteps.length - 1 ? "Continue to Documents" : undefined}
            />

            {/* Dev Mode Skip Button */}
            {isDevelopment && currentStep === formSteps.length - 1 && (
              <div className="flex justify-center">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleSkip}
                  className="text-xs text-slate-500"
                >
                  Skip (Dev Mode)
                </Button>
              </div>
            )}
          </form>
        </Form>
      </div>
    </div>
  )
}