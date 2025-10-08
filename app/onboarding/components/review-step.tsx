"use client"

import type { OnboardingFormData } from "../page"

interface ReviewStepProps {
  formData: OnboardingFormData
}

export function ReviewStep({ formData }: ReviewStepProps) {
  const InfoRow = ({ label, value }: { label: string; value?: string }) => {
    if (!value) return null
    return (
      <div className="flex justify-between py-3 border-b border-gray-100">
        <span className="text-sm font-medium text-gray-600">{label}</span>
        <span className="text-sm text-gray-900 text-right max-w-md">{value}</span>
      </div>
    )
  }

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="mb-6">
      <h3 className="text-base font-semibold text-gray-900 mb-3">{title}</h3>
      <div className="bg-gray-50 rounded-lg p-4 space-y-0">{children}</div>
    </div>
  )

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Review & Submit</h2>
        <p className="text-sm text-gray-600">
          Please review all information carefully before submitting. You can go back to edit any section.
        </p>
      </div>

      <div className="border border-gray-200 rounded-lg p-6 bg-white">
        <Section title="Company Information">
          <InfoRow label="Company Name" value={formData.companyName} />
          <InfoRow label="Company Address" value={formData.companyAddress} />
        </Section>

        <Section title="Project Details">
          <InfoRow label="Project Name" value={formData.projectName} />
          <InfoRow label="Project Address" value={formData.projectAddress} />
          <InfoRow label="Nature of Business" value={formData.natureOfBusiness} />
          <InfoRow label="Owner/Proponent" value={formData.ownerProponent} />
        </Section>

        <Section title="Contact Person">
          <InfoRow label="Full Name" value={formData.contactName} />
          <InfoRow label="Phone Number" value={formData.contactPhone} />
          <InfoRow label="Email Address" value={formData.contactEmail} />
        </Section>

        {(formData.managingHeadEmail ||
          formData.managingHeadContact ||
          formData.pcoEmail ||
          formData.pcoContact) && (
          <Section title="Additional Contacts">
            {(formData.managingHeadEmail || formData.managingHeadContact) && (
              <>
                <div className="text-xs font-semibold text-gray-700 uppercase tracking-wide py-2">
                  Managing Head
                </div>
                <InfoRow label="Email" value={formData.managingHeadEmail} />
                <InfoRow label="Contact Number" value={formData.managingHeadContact} />
              </>
            )}
            {(formData.pcoEmail || formData.pcoContact) && (
              <>
                <div className="text-xs font-semibold text-gray-700 uppercase tracking-wide py-2 mt-2">
                  Pollution Control Officer
                </div>
                <InfoRow label="Email" value={formData.pcoEmail} />
                <InfoRow label="Contact Number" value={formData.pcoContact} />
              </>
            )}
          </Section>
        )}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex gap-3">
          <svg
            className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5"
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
            <p className="text-sm font-medium text-blue-900">Ready to submit?</p>
            <p className="text-sm text-blue-700 mt-1">
              By submitting this form, you confirm that all information provided is accurate and will be
              used for your DENR Permit to Operate and Discharge Permit application.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
