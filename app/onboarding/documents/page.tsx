"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useOnboardingStore } from "@/lib/store/onboarding-store"

export default function DocumentsPage() {
  const router = useRouter()
  const documents = useOnboardingStore((state) => state.documents)
  const updateDocument = useOnboardingStore((state) => state.updateDocument)
  const markSectionComplete = useOnboardingStore((state) => state.markSectionComplete)

  const [eccFile, setEccFile] = useState<File | null>(documents.ecc?.file || null)
  const [secDtiFile, setSecDtiFile] = useState<File | null>(documents.secDti?.file || null)
  const [govIdFile, setGovIdFile] = useState<File | null>(documents.governmentId?.file || null)

  const handleFileChange = (
    type: "ecc" | "secDti" | "governmentId",
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0] || null
    if (type === "ecc") setEccFile(file)
    if (type === "secDti") setSecDtiFile(file)
    if (type === "governmentId") setGovIdFile(file)

    if (file) {
      updateDocument(type, file)
    }
  }

  const handleRemoveFile = (type: "ecc" | "secDti" | "governmentId") => {
    if (type === "ecc") setEccFile(null)
    if (type === "secDti") setSecDtiFile(null)
    if (type === "governmentId") setGovIdFile(null)
    updateDocument(type, null)
  }

  const handleContinue = () => {
    markSectionComplete("documents")
    router.push("/onboarding/review")
  }

  const handleSkip = () => {
    console.log("⏭️ Skipping documents step (dev mode)")
    markSectionComplete("documents")
    router.push("/onboarding/review")
  }

  const isDevelopment = process.env.NEXT_PUBLIC_NODE_ENV === "development"
  const allFilesUploaded = eccFile && secDtiFile && govIdFile

  const FileUploadCard = ({
    title,
    description,
    file,
    onChange,
    onRemove,
    required = true,
  }: {
    title: string
    description: string
    file: File | null
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    onRemove: () => void
    required?: boolean
  }) => (
    <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-2">
            {title} {required && <span className="text-red-500">*</span>}
          </h2>
          <p className="text-xs text-slate-600 mt-1">{description}</p>
        </div>
      </div>

      {file ? (
        <div className="bg-blue-50 border border-blue-200 rounded-sm p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <div>
                <p className="text-sm font-medium text-slate-900">{file.name}</p>
                <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(2)} KB</p>
              </div>
            </div>
            <button
              onClick={onRemove}
              className="text-slate-400 hover:text-red-600 transition-colors"
              type="button"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      ) : (
        <label className="block cursor-pointer">
          <div className="border-2 border-dashed border-slate-300 rounded-sm p-8 text-center hover:border-blue-400 hover:bg-blue-50 transition-all">
            <svg
              className="w-10 h-10 text-slate-400 mx-auto mb-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <p className="text-sm font-medium text-slate-700 mb-1">Click to upload or drag and drop</p>
            <p className="text-xs text-slate-500">PDF, PNG, JPG up to 10MB</p>
          </div>
          <input
            type="file"
            className="hidden"
            accept=".pdf,.png,.jpg,.jpeg"
            onChange={onChange}
          />
        </label>
      )}
    </div>
  )

  return (
    <div className="flex min-h-screen bg-white">
      {/* Main Content Area */}
      <div className="flex-1 overflow-auto bg-slate-50">
        <div className="max-w-5xl mx-auto py-8 px-12">
          {/* Page Header */}
          <h1 className="text-2xl font-light text-slate-900 mb-6">Upload Documents</h1>

          {/* Document Upload Cards */}
          <div className="space-y-6">
            <FileUploadCard
              title="Environmental Compliance Certificate (ECC)"
              description="Valid ECC issued by DENR for your project or facility. This certificate confirms that your project complies with environmental standards and regulations."
              file={eccFile}
              onChange={(e) => handleFileChange("ecc", e)}
              onRemove={() => handleRemoveFile("ecc")}
            />

            <FileUploadCard
              title="SEC/DTI Certificate"
              description="Business registration certificate from the Securities and Exchange Commission (SEC) for corporations, or Department of Trade and Industry (DTI) for sole proprietorships. This proves your business is legally registered."
              file={secDtiFile}
              onChange={(e) => handleFileChange("secDti", e)}
              onRemove={() => handleRemoveFile("secDti")}
            />

            <FileUploadCard
              title="Government ID of Proponent"
              description="Valid government-issued ID of the project owner or proponent (e.g., Driver's License, Passport, UMID, PhilID). This verifies the identity of the person responsible for the project."
              file={govIdFile}
              onChange={(e) => handleFileChange("governmentId", e)}
              onRemove={() => handleRemoveFile("governmentId")}
            />
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-3 pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/onboarding")}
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
              Back to Information
            </Button>

            <Button
              onClick={handleContinue}
              disabled={!allFilesUploaded && !isDevelopment}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white"
            >
              Continue to Review
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Button>
            {isDevelopment && !allFilesUploaded && (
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
        </div>
      </div>

      {/* Right Sidebar - Placeholder for consistency */}
      <div className="w-96 bg-slate-50 flex-shrink-0"></div>
    </div>
  )
}
