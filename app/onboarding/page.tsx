"use client"

import { useEffect, useRef, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import { useOnboardingStore } from "@/lib/store/onboarding-store"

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

const sections = [
  { id: "company", name: "Company Information" },
  { id: "project", name: "Project Details" },
  { id: "contact", name: "Contact Person" },
  { id: "additional", name: "Additional Contacts" },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [activeSection, setActiveSection] = useState("company")
  const [isHydrated, setIsHydrated] = useState(false)

  // Section refs for scrolling
  const companyRef = useRef<HTMLDivElement>(null)
  const projectRef = useRef<HTMLDivElement>(null)
  const contactRef = useRef<HTMLDivElement>(null)
  const additionalRef = useRef<HTMLDivElement>(null)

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
      updateFormData(value as Partial<OnboardingFormData>)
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

  const isDevelopment = process.env.NEXT_PUBLIC_NODE_ENV === "development"

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>, sectionId: string) => {
    setActiveSection(sectionId)
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <div className="flex min-h-screen bg-white">
      {/* Main Content Area */}
      <div className="flex-1 overflow-auto bg-gray-50">
        <div className="max-w-5xl mx-auto py-12 px-16">
          <h1 className="text-3xl font-normal text-gray-900 mb-16">Enter Information</h1>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-12">
              {/* Company Information Section */}
              <div ref={companyRef} className="scroll-mt-8">
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8">
                  <h2 className="text-2xl font-medium text-gray-900 mb-8">Company Information</h2>
                  <div className="space-y-8">
                    <FormField
                      control={form.control}
                      name="companyName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-gray-700">
                            Company Name
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g., Acme Environmental Solutions Inc."
                              {...field}
                              className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                            />
                          </FormControl>
                          <FormDescription className="text-xs text-gray-500 mt-1">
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
                          <FormLabel className="text-sm font-medium text-gray-700">
                            Company Address
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g., 123 Main Street, Barangay San Roque, Quezon City, Metro Manila"
                              {...field}
                              className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                            />
                          </FormControl>
                          <FormDescription className="text-xs text-gray-500 mt-1">
                            Complete business address including barangay, city, and region
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </div>

              {/* Project Details Section */}
              <div ref={projectRef} className="scroll-mt-8">
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8">
                  <h2 className="text-2xl font-medium text-gray-900 mb-8">Project Details</h2>
                  <div className="space-y-8">
                    <FormField
                      control={form.control}
                      name="projectName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-gray-700">
                            Project Name
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g., Metro Manila Wastewater Treatment Facility"
                              {...field}
                              className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                            />
                          </FormControl>
                          <FormDescription className="text-xs text-gray-500 mt-1">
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
                          <FormLabel className="text-sm font-medium text-gray-700">
                            Project Address
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g., Lot 5 Block 3, Industrial Park, Calamba, Laguna"
                              {...field}
                              className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                            />
                          </FormControl>
                          <FormDescription className="text-xs text-gray-500 mt-1">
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
                          <FormLabel className="text-sm font-medium text-gray-700">
                            Nature of Business
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g., Manufacturing - Electronics Assembly, Food Processing, Mining Operations"
                              {...field}
                              className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                            />
                          </FormControl>
                          <FormDescription className="text-xs text-gray-500 mt-1">
                            Describe the type of business or industrial activity conducted at this
                            facility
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
                          <FormLabel className="text-sm font-medium text-gray-700">
                            Owner/Proponent
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g., Juan Dela Cruz or Acme Environmental Solutions Inc."
                              {...field}
                              className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                            />
                          </FormControl>
                          <FormDescription className="text-xs text-gray-500 mt-1">
                            Name of the individual or organization that owns or is proposing this
                            project
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </div>

              {/* Contact Person Section */}
              <div ref={contactRef} className="scroll-mt-8">
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8">
                  <h2 className="text-2xl font-medium text-gray-900 mb-8">Contact Person</h2>
                  <div className="space-y-8">
                    <FormField
                      control={form.control}
                      name="contactName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-gray-700">
                            Full Name
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g., Maria Santos"
                              {...field}
                              className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                            />
                          </FormControl>
                          <FormDescription className="text-xs text-gray-500 mt-1">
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
                          <FormLabel className="text-sm font-medium text-gray-700">
                            Phone Number
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g., +63 917 123 4567"
                              {...field}
                              className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                            />
                          </FormControl>
                          <FormDescription className="text-xs text-gray-500 mt-1">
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
                          <FormLabel className="text-sm font-medium text-gray-700">
                            Email Address
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="e.g., maria.santos@company.com"
                              {...field}
                              className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                            />
                          </FormControl>
                          <FormDescription className="text-xs text-gray-500 mt-1">
                            Email address for receiving updates and official communications from
                            DENR
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </div>

              {/* Additional Contacts Section */}
              <div ref={additionalRef} className="scroll-mt-8">
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8">
                  <h2 className="text-2xl font-medium text-gray-900 mb-8">Additional Contacts</h2>

                  <div className="bg-blue-50 border border-blue-200 rounded-md p-4 mb-8">
                    <p className="text-sm text-blue-800">
                      <strong>Optional:</strong> These contacts are not required but can help with
                      better coordination and communication throughout the permit process.
                    </p>
                  </div>

                  <div className="space-y-10">
                    {/* Managing Head Section */}
                    <div className="space-y-8">
                      <h3 className="text-lg font-medium text-gray-900">Managing Head</h3>
                      <div className="space-y-8">
                        <FormField
                          control={form.control}
                          name="managingHeadEmail"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium text-gray-700">
                                Email Address
                              </FormLabel>
                              <FormControl>
                                <Input
                                  type="email"
                                  placeholder="e.g., director@company.com"
                                  {...field}
                                  className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                />
                              </FormControl>
                              <FormDescription className="text-xs text-gray-500 mt-1">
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
                              <FormLabel className="text-sm font-medium text-gray-700">
                                Contact Number
                              </FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="e.g., +63 917 987 6543"
                                  {...field}
                                  className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                />
                              </FormControl>
                              <FormDescription className="text-xs text-gray-500 mt-1">
                                Phone number of the managing head
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>

                    {/* PCO Section */}
                    <div className="space-y-8">
                      <h3 className="text-lg font-medium text-gray-900">
                        Pollution Control Officer (PCO)
                      </h3>
                      <div className="space-y-8">
                        <FormField
                          control={form.control}
                          name="pcoEmail"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium text-gray-700">
                                Email Address
                              </FormLabel>
                              <FormControl>
                                <Input
                                  type="email"
                                  placeholder="e.g., pco@company.com"
                                  {...field}
                                  className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                />
                              </FormControl>
                              <FormDescription className="text-xs text-gray-500 mt-1">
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
                              <FormLabel className="text-sm font-medium text-gray-700">
                                Contact Number
                              </FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="e.g., +63 917 555 1234"
                                  {...field}
                                  className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                />
                              </FormControl>
                              <FormDescription className="text-xs text-gray-500 mt-1">
                                Phone number of the PCO
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-8 flex gap-3">
                <Button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white"
                  disabled={form.formState.isSubmitting}
                >
                  {form.formState.isSubmitting ? "Saving..." : "Continue to Documents"}
                </Button>
                {isDevelopment && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleSkip}
                    className="px-6 py-2"
                  >
                    Skip (Dev)
                  </Button>
                )}
              </div>
            </form>
          </Form>
        </div>
      </div>

      {/* Right Sidebar - Card with Navigation + Summary */}
      <div className="w-96 bg-gray-50 flex-shrink-0 py-8 px-6">
        <div className="sticky top-8">
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
            {/* Card Header with Icon */}
            <div className="border-b border-gray-200 px-6 py-4">
              <div className="flex items-center justify-center gap-8">
                <button className="p-2 hover:bg-gray-50 rounded transition-colors">
                  <svg
                    className="w-5 h-5 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Card Content */}
            <div className="px-6 py-6">
              {/* Form Section Navigation */}
              <nav className="mb-8 space-y-1">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => {
                      if (section.id === "company") scrollToSection(companyRef, section.id)
                      if (section.id === "project") scrollToSection(projectRef, section.id)
                      if (section.id === "contact") scrollToSection(contactRef, section.id)
                      if (section.id === "additional") scrollToSection(additionalRef, section.id)
                    }}
                    className={`
                      w-full text-left px-3 py-2.5 text-sm rounded transition-colors flex items-center gap-2.5
                      ${activeSection === section.id ? "text-blue-600 font-medium" : "text-gray-600 hover:text-gray-900"}
                    `}
                  >
                    <div
                      className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${activeSection === section.id ? "bg-blue-600" : "bg-gray-300"}`}
                    />
                    {section.name}
                  </button>
                ))}
              </nav>

              {/* Divider */}
              <div className="border-t border-gray-200 mb-6"></div>

              {/* Summary Section */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-6">SUMMARY</h3>
                <div className="space-y-6 text-sm">
                  <div>
                    <div className="text-blue-600 font-medium mb-2">Company Name</div>
                    <div className="text-gray-600">{form.watch("companyName") || "—"}</div>
                  </div>
                  <div>
                    <div className="text-gray-700 mb-2">Incorporator Name</div>
                    <div className="text-gray-600">{form.watch("contactName") || "—"}</div>
                  </div>
                  <div>
                    <div className="text-gray-700 mb-2">Incorporator Email</div>
                    <div className="text-gray-600">{form.watch("contactEmail") || "—"}</div>
                  </div>
                  <div>
                    <div className="text-gray-700 mb-2">Incorporator Phone</div>
                    <div className="text-gray-600">{form.watch("contactPhone") || "—"}</div>
                  </div>
                  <div>
                    <div className="text-gray-700 mb-2">Incorporator Address</div>
                    <div className="text-gray-600">{form.watch("companyAddress") || "—"}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
