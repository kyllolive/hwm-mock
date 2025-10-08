"use client"

import { UseFormReturn } from "react-hook-form"
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import type { OnboardingFormData } from "../page"

interface ProjectInfoStepProps {
  form: UseFormReturn<OnboardingFormData>
}

export function ProjectInfoStep({ form }: ProjectInfoStepProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <FormField
          control={form.control}
          name="projectName"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base font-medium text-gray-700">
                Project Name <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g., Metro Manila Wastewater Treatment Facility"
                  {...field}
                  className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-base"
                />
              </FormControl>
              <FormDescription className="text-sm text-gray-500 mt-2">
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
              <FormLabel className="text-base font-medium text-gray-700">
                Project Address <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g., Lot 5 Block 3, Industrial Park, Calamba, Laguna"
                  {...field}
                  className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-base"
                />
              </FormControl>
              <FormDescription className="text-sm text-gray-500 mt-2">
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
              <FormLabel className="text-base font-medium text-gray-700">
                Nature of Business <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g., Manufacturing - Electronics Assembly, Food Processing, Mining Operations"
                  {...field}
                  className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-base"
                />
              </FormControl>
              <FormDescription className="text-sm text-gray-500 mt-2">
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
              <FormLabel className="text-base font-medium text-gray-700">
                Owner/Proponent <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g., Juan Dela Cruz or Acme Environmental Solutions Inc."
                  {...field}
                  className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-base"
                />
              </FormControl>
              <FormDescription className="text-sm text-gray-500 mt-2">
                Name of the individual or organization that owns or is proposing this project
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  )
}
