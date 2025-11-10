"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useRouter } from "next/navigation"
import { useOnboardingStore } from "@/lib/store/onboarding-store"
import Link from "next/link"
import { toast } from "sonner"
import {
  CheckCircle2,
  FileText,
  Shield,
  Clock,
  Edit2,
  Lock,
  Sparkles,
  Building2,
  User,
  Mail,
  Phone,
  MapPin,
} from "lucide-react"
import { useState } from "react"

export default function ReviewPage() {
  const router = useRouter()
  const formData = useOnboardingStore((state) => state.formData)
  const documents = useOnboardingStore((state) => state.documents)
  const markSectionComplete = useOnboardingStore((state) => state.markSectionComplete)
  const resetStore = useOnboardingStore((state) => state.resetStore)
  const isDevelopment = process.env.NEXT_PUBLIC_NODE_ENV === "development"
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async () => {
    setIsSubmitting(true)
    console.log("Final submission:", { formData, documents })

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    markSectionComplete("review")
    toast.success("Application submitted successfully!", {
      description: "We'll review your application and get back to you within 2-3 business days.",
      duration: 5000,
    })
    resetStore()
    router.push("/dashboard")
  }

  // Calculate completion
  const documentsCount = [documents.ecc, documents.secDti, documents.governmentId].filter(
    Boolean
  ).length
  const totalDocuments = 3
  const isComplete = documentsCount === totalDocuments

  const InfoRow = ({
    label,
    value,
    icon,
  }: {
    label: string
    value?: string
    icon?: React.ReactNode
  }) => {
    if (!value) return null
    return (
      <div className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
        <div className="flex items-center gap-2">
          {icon && <span className="text-slate-400">{icon}</span>}
          <span className="text-sm text-slate-600">{label}</span>
        </div>
        <span className="text-sm font-medium text-slate-900 text-right max-w-md">{value}</span>
      </div>
    )
  }

  const Section = ({
    title,
    editLink,
    icon,
    children,
  }: {
    title: string
    editLink: string
    icon?: React.ReactNode
    children: React.ReactNode
  }) => (
    <div className="group">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {icon && <span className="text-blue-600">{icon}</span>}
          <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
        </div>
        <Link
          href={editLink}
          className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-medium opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Edit2 className="w-3 h-3" />
          Edit
        </Link>
      </div>
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">{children}</div>
    </div>
  )

  const DocumentItem = ({ name, file }: { name: string; file: File | null | undefined }) => {
    if (!file) return null
    const extension = file.name.split(".").pop()?.toUpperCase() || "FILE"
    return (
      <div className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center flex-shrink-0">
            <FileText className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium text-slate-900">{file.name}</p>
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                {extension}
              </Badge>
            </div>
            <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(2)} KB • Uploaded</p>
          </div>
        </div>
        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-white">
      {/* Main Content Area */}
      <div className="flex-1 overflow-auto bg-slate-50">
        <div className="max-w-5xl mx-auto py-8 px-12">
          {/* Header with Progress */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h1 className="text-2xl font-light text-slate-900">Review & Submit</h1>
                  {isDevelopment && (
                    <Badge
                      variant="outline"
                      className="bg-yellow-50 text-yellow-700 border-yellow-200 text-xs"
                    >
                      DEV MODE
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-slate-600">
                  Review your information before final submission
                </p>
              </div>
              <div className="flex items-center gap-3">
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
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  <span className="text-xs font-medium text-blue-600">Almost there!</span>
                </div>
              </div>
            </div>
          </div>

          {/* Application Information Card */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                <Building2 className="w-4 h-4 text-blue-600" />
              </div>
              <h2 className="text-lg font-semibold text-slate-900">Application Information</h2>
            </div>

            <div className="space-y-6">
              <Section
                title="Company Information"
                editLink="/onboarding"
                icon={<Building2 className="w-4 h-4" />}
              >
                <InfoRow
                  label="Company Name"
                  value={formData.companyName}
                  icon={<Building2 className="w-4 h-4" />}
                />
                <InfoRow
                  label="Company Address"
                  value={formData.companyAddress}
                  icon={<MapPin className="w-4 h-4" />}
                />
              </Section>

              <Section
                title="Project Details"
                editLink="/onboarding"
                icon={<FileText className="w-4 h-4" />}
              >
                <InfoRow label="Project Name" value={formData.projectName} />
                <InfoRow
                  label="Project Address"
                  value={formData.projectAddress}
                  icon={<MapPin className="w-4 h-4" />}
                />
                <InfoRow label="Nature of Business" value={formData.natureOfBusiness} />
                <InfoRow
                  label="Owner/Proponent"
                  value={formData.ownerProponent}
                  icon={<User className="w-4 h-4" />}
                />
              </Section>

              <Section
                title="Contact Person"
                editLink="/onboarding"
                icon={<User className="w-4 h-4" />}
              >
                <InfoRow
                  label="Full Name"
                  value={formData.contactName}
                  icon={<User className="w-4 h-4" />}
                />
                <InfoRow
                  label="Phone Number"
                  value={formData.contactPhone}
                  icon={<Phone className="w-4 h-4" />}
                />
                <InfoRow
                  label="Email Address"
                  value={formData.contactEmail}
                  icon={<Mail className="w-4 h-4" />}
                />
              </Section>

              {(formData.managingHeadEmail ||
                formData.managingHeadContact ||
                formData.pcoEmail ||
                formData.pcoContact) && (
                <Section
                  title="Additional Contacts"
                  editLink="/onboarding"
                  icon={<User className="w-4 h-4" />}
                >
                  {(formData.managingHeadEmail || formData.managingHeadContact) && (
                    <>
                      <div className="text-xs font-semibold text-slate-700 uppercase tracking-wide py-2">
                        Managing Head
                      </div>
                      <InfoRow
                        label="Email"
                        value={formData.managingHeadEmail}
                        icon={<Mail className="w-4 h-4" />}
                      />
                      <InfoRow
                        label="Contact Number"
                        value={formData.managingHeadContact}
                        icon={<Phone className="w-4 h-4" />}
                      />
                    </>
                  )}
                  {(formData.pcoEmail || formData.pcoContact) && (
                    <>
                      <div className="text-xs font-semibold text-slate-700 uppercase tracking-wide py-2 mt-3">
                        Pollution Control Officer
                      </div>
                      <InfoRow
                        label="Email"
                        value={formData.pcoEmail}
                        icon={<Mail className="w-4 h-4" />}
                      />
                      <InfoRow
                        label="Contact Number"
                        value={formData.pcoContact}
                        icon={<Phone className="w-4 h-4" />}
                      />
                    </>
                  )}
                </Section>
              )}
            </div>
          </div>

          {/* Documents Review Card */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                  <FileText className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">Uploaded Documents</h2>
                  <p className="text-xs text-slate-500">
                    {documentsCount} of {totalDocuments} documents uploaded
                  </p>
                </div>
              </div>
              <Link
                href="/onboarding/documents"
                className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-medium"
              >
                <Edit2 className="w-3 h-3" />
                Edit
              </Link>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
              <DocumentItem
                name="Environmental Compliance Certificate (ECC)"
                file={documents.ecc?.file}
              />
              <DocumentItem name="SEC/DTI Certificate" file={documents.secDti?.file} />
              <DocumentItem name="Government ID of Proponent" file={documents.governmentId?.file} />
            </div>
          </div>

          {/* Security & Trust Banner */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-slate-900 mb-1">Secure Submission</h3>
                <p className="text-xs text-slate-600 mb-2">
                  Your information is encrypted and securely transmitted to DENR. Estimated review
                  time: 2-3 business days.
                </p>
                <div className="flex items-center gap-3 text-[10px] text-slate-500">
                  <div className="flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    <span>SSL Encrypted</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>Fast Processing</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Verified Platform</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/onboarding/documents")}
              className="px-6 py-2"
              disabled={isSubmitting}
            >
              <Edit2 className="w-4 h-4 mr-2" />
              Back to Documents
            </Button>

            <Button
              onClick={handleSubmit}
              disabled={!isComplete || isSubmitting}
              className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white disabled:bg-slate-300"
            >
              {isSubmitting ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Submitting...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Submit Application
                </>
              )}
            </Button>
          </div>

          {/* Helpful Note */}
          <p className="text-center text-xs text-slate-500 mt-4">
            By submitting, you confirm that all information provided is accurate and complete.
          </p>
        </div>
      </div>

      {/* Right Sidebar - Placeholder for consistency */}
      <div className="w-96 bg-slate-50 flex-shrink-0"></div>
    </div>
  )
}
