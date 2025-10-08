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
    <div className="bg-white border border-gray-200 rounded-sm p-7 hover:border-gray-300 hover:shadow-sm transition-all">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="text-base font-semibold text-gray-900 mb-2">
            {title} {required && <span className="text-red-500">*</span>}
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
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
                <p className="text-sm font-medium text-gray-900">{file.name}</p>
                <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(2)} KB</p>
              </div>
            </div>
            <button
              onClick={onRemove}
              className="text-gray-400 hover:text-red-600 transition-colors"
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
          <div className="border-2 border-dashed border-gray-300 rounded-sm p-8 text-center hover:border-blue-400 hover:bg-blue-50 transition-all">
            <svg
              className="w-10 h-10 text-gray-400 mx-auto mb-3"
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
            <p className="text-sm font-medium text-gray-700 mb-1">Click to upload or drag and drop</p>
            <p className="text-xs text-gray-500">PDF, PNG, JPG up to 10MB</p>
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
    <div className="space-y-10">
      {/* Page Header */}
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-gray-900">Upload Documents</h1>
        <p className="text-base text-gray-600">
          Upload the required documents for your DENR application. All documents must be clear, valid, and properly formatted.
        </p>
      </div>

      {/* Important Info Box */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-sm p-6">
        <div className="flex gap-4">
          <svg
            className="w-6 h-6 text-blue-600 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <div>
            <h3 className="text-base font-semibold text-blue-900 mb-2">Document Requirements</h3>
            <ul className="text-sm text-blue-800 space-y-1.5">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span><strong>File formats:</strong> PDF, PNG, or JPG only</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span><strong>File size:</strong> Maximum 10MB per document</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span><strong>Quality:</strong> Documents must be clear, legible, and not expired</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span><strong>Authenticity:</strong> All documents must be valid and match the information provided</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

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

      {/* Progress Indicator */}
      {allFilesUploaded && (
        <div className="bg-green-50 border border-green-200 rounded-sm p-4">
          <div className="flex gap-3 items-center">
            <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <p className="text-sm font-medium text-green-900">
              All required documents uploaded successfully. You can proceed to review.
            </p>
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-4 pt-8 border-t border-gray-200">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/onboarding")}
          className="flex-1 h-12 font-medium text-base"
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
          disabled={!allFilesUploaded}
          className="flex-1 h-12 font-medium text-base bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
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
      </div>
    </div>
  )
}
