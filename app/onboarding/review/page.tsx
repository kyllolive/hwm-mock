"use client"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useOnboardingStore } from "@/lib/store/onboarding-store"
import Link from "next/link"
import { toast } from "sonner"

export default function ReviewPage() {
  const router = useRouter()
  const formData = useOnboardingStore((state) => state.formData)
  const documents = useOnboardingStore((state) => state.documents)
  const markSectionComplete = useOnboardingStore((state) => state.markSectionComplete)
  const resetStore = useOnboardingStore((state) => state.resetStore)
  const isDevelopment = process.env.NEXT_PUBLIC_NODE_ENV === "development"

  const handleSubmit = async () => {
    console.log("Final submission:", { formData, documents })
    markSectionComplete("review")
    toast.success("DENR Application submitted successfully!")
    resetStore()
    router.push("/dashboard")
  }

  const InfoRow = ({ label, value }: { label: string; value?: string }) => {
    if (!value) return null
    return (
      <div className="flex justify-between py-4 border-b border-gray-100 last:border-0">
        <span className="text-sm font-medium text-gray-600">{label}</span>
        <span className="text-sm text-gray-900 text-right max-w-md">{value}</span>
      </div>
    )
  }

  const Section = ({
    title,
    editLink,
    children,
  }: {
    title: string
    editLink: string
    children: React.ReactNode
  }) => (
    <div className="mb-8 last:mb-0">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-medium text-gray-900">{title}</h3>
        <Link
          href={editLink}
          className="text-sm text-blue-600 hover:text-blue-700 hover:underline font-medium"
        >
          Edit
        </Link>
      </div>
      <div className="bg-gray-50 rounded-sm p-5 space-y-0">{children}</div>
    </div>
  )

  const DocumentItem = ({ name, file }: { name: string; file: File | null | undefined }) => {
    if (!file) return null
    return (
      <div className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
        <div className="flex items-center gap-3">
          <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          <div>
            <p className="text-sm font-medium text-gray-900">{name}</p>
            <p className="text-xs text-gray-500">{file.name}</p>
          </div>
        </div>
        <span className="text-xs text-gray-500">{(file.size / 1024).toFixed(2)} KB</span>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-white">
      {/* Main Content Area */}
      <div className="flex-1 overflow-auto bg-gray-50">
        <div className="max-w-5xl mx-auto py-12 px-16">
          {/* Page Header */}
          <div className="flex items-center gap-3 mb-16">
            <h1 className="text-3xl font-normal text-gray-900">Review & Submit</h1>
            {isDevelopment && (
              <span className="px-2 py-1 text-xs font-semibold bg-yellow-100 text-yellow-800 rounded">
                DEV MODE
              </span>
            )}
          </div>

          {/* Form Data Review */}
          <div className="space-y-12">
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-medium text-gray-900 mb-8">Application Information</h2>

              <Section title="Company Information" editLink="/onboarding">
                <InfoRow label="Company Name" value={formData.companyName} />
                <InfoRow label="Company Address" value={formData.companyAddress} />
              </Section>

              <Section title="Project Details" editLink="/onboarding">
                <InfoRow label="Project Name" value={formData.projectName} />
                <InfoRow label="Project Address" value={formData.projectAddress} />
                <InfoRow label="Nature of Business" value={formData.natureOfBusiness} />
                <InfoRow label="Owner/Proponent" value={formData.ownerProponent} />
              </Section>

              <Section title="Contact Person" editLink="/onboarding">
                <InfoRow label="Full Name" value={formData.contactName} />
                <InfoRow label="Phone Number" value={formData.contactPhone} />
                <InfoRow label="Email Address" value={formData.contactEmail} />
              </Section>

              {(formData.managingHeadEmail ||
                formData.managingHeadContact ||
                formData.pcoEmail ||
                formData.pcoContact) && (
                <Section title="Additional Contacts" editLink="/onboarding">
                  {(formData.managingHeadEmail || formData.managingHeadContact) && (
                    <>
                      <div className="text-xs font-semibold text-gray-700 uppercase tracking-wide py-3">
                        Managing Head
                      </div>
                      <InfoRow label="Email" value={formData.managingHeadEmail} />
                      <InfoRow label="Contact Number" value={formData.managingHeadContact} />
                    </>
                  )}
                  {(formData.pcoEmail || formData.pcoContact) && (
                    <>
                      <div className="text-xs font-semibold text-gray-700 uppercase tracking-wide py-3 mt-3">
                        Pollution Control Officer
                      </div>
                      <InfoRow label="Email" value={formData.pcoEmail} />
                      <InfoRow label="Contact Number" value={formData.pcoContact} />
                    </>
                  )}
                </Section>
              )}
            </div>

            {/* Documents Review */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-medium text-gray-900">Uploaded Documents</h2>
                <Link
                  href="/onboarding/documents"
                  className="text-sm text-blue-600 hover:text-blue-700 hover:underline font-medium"
                >
                  Edit
                </Link>
              </div>
              <div className="bg-gray-50 rounded-sm p-5">
                <DocumentItem
                  name="Environmental Compliance Certificate (ECC)"
                  file={documents.ecc?.file}
                />
                <DocumentItem name="SEC/DTI Certificate" file={documents.secDti?.file} />
                <DocumentItem name="Government ID of Proponent" file={documents.governmentId?.file} />
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-3 pt-8">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/onboarding/documents")}
              className="px-6 py-2"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to Documents
            </Button>

            <Button
              onClick={handleSubmit}
              className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Submit Application
            </Button>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Placeholder for consistency */}
      <div className="w-96 bg-gray-50 flex-shrink-0"></div>
    </div>
  )
}
