import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"

// Form data types
export interface OnboardingFormData {
  // Company Information
  companyName: string
  companyAddress: string

  // Project Details
  projectName: string
  projectAddress: string
  natureOfBusiness: string
  ownerProponent: string

  // Contact Person
  contactName: string
  contactPhone: string
  contactEmail: string

  // Optional Contacts
  managingHeadEmail?: string
  managingHeadContact?: string
  pcoEmail?: string
  pcoContact?: string
}

// Document upload types
export interface DocumentFile {
  file: File | null
  preview?: string
  uploadedAt?: Date
}

export interface OnboardingDocuments {
  ecc: DocumentFile | null // Environmental Compliance Certificate
  secDti: DocumentFile | null // SEC/DTI Certificate
  governmentId: DocumentFile | null // Government ID of proponent
}

// Store state interface
interface OnboardingStore {
  // Form data
  formData: OnboardingFormData

  // Documents
  documents: OnboardingDocuments

  // Progress tracking
  currentStep: number
  completedSections: {
    information: boolean
    documents: boolean
    review: boolean
  }

  // Actions
  updateFormData: (data: Partial<OnboardingFormData>) => void
  updateDocument: (docType: keyof OnboardingDocuments, file: File | null) => void
  setCurrentStep: (step: number) => void
  markSectionComplete: (section: keyof OnboardingStore["completedSections"]) => void
  resetStore: () => void
}

// Initial state
const initialFormData: OnboardingFormData = {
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
}

const initialDocuments: OnboardingDocuments = {
  ecc: null,
  secDti: null,
  governmentId: null,
}

const initialCompletedSections = {
  information: false,
  documents: false,
  review: false,
}

// Create the store with persistence
export const useOnboardingStore = create<OnboardingStore>()(
  persist(
    (set) => ({
      // Initial state
      formData: initialFormData,
      documents: initialDocuments,
      currentStep: 0,
      completedSections: initialCompletedSections,

      // Actions
      updateFormData: (data) =>
        set((state) => ({
          formData: { ...state.formData, ...data },
        })),

      updateDocument: (docType, file) =>
        set((state) => ({
          documents: {
            ...state.documents,
            [docType]: file
              ? {
                  file,
                  preview: URL.createObjectURL(file),
                  uploadedAt: new Date(),
                }
              : null,
          },
        })),

      setCurrentStep: (step) =>
        set(() => ({
          currentStep: step,
        })),

      markSectionComplete: (section) =>
        set((state) => ({
          completedSections: {
            ...state.completedSections,
            [section]: true,
          },
        })),

      resetStore: () =>
        set({
          formData: initialFormData,
          documents: initialDocuments,
          currentStep: 0,
          completedSections: initialCompletedSections,
        }),
    }),
    {
      name: "onboarding-storage", // localStorage key
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        formData: state.formData,
        currentStep: state.currentStep,
        completedSections: state.completedSections,
        // Note: We don't persist documents (File objects) as they can't be serialized
      }),
      skipHydration: false,
    }
  )
)
