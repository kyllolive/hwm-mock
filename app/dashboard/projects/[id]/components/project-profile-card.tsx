"use client"

import {
  IconBuilding,
  IconUser,
  IconPhone,
  IconBriefcase,
  IconMapPin,
  IconHash,
  IconTruck,
  IconCopy,
  IconCheck,
} from "@tabler/icons-react"
import { useState } from "react"
import type { ProjectDetail } from "../mock-data"

interface ProjectProfileCardProps {
  project: ProjectDetail
}

function CopyableReferenceNumber({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(value)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={handleCopy}
      className="group/copy w-full text-left transition-all duration-200 hover:scale-[1.01]"
    >
      <div className="relative flex items-center justify-between gap-3 bg-gradient-to-br from-slate-50 to-slate-100/50 border border-slate-200 rounded-lg px-3 py-2.5 group-hover/copy:border-slate-300 group-hover/copy:shadow-sm transition-all duration-200">
        <div className="flex-1 min-w-0">
          <div className="text-[10px] font-medium text-slate-500 uppercase tracking-wide mb-1">
            {label}
          </div>
          <div className="text-sm font-mono font-medium text-slate-900 truncate">{value}</div>
        </div>
        <div className="flex-shrink-0">
          {copied ? (
            <div className="flex items-center gap-1.5 text-emerald-600">
              <IconCheck className="w-4 h-4" stroke={2.5} />
              <span className="text-[10px] font-semibold">Copied</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-slate-400 group-hover/copy:text-slate-600 transition-colors">
              <IconCopy className="w-4 h-4" stroke={2} />
              <span className="text-[10px] font-medium opacity-0 group-hover/copy:opacity-100 transition-opacity">
                Copy
              </span>
            </div>
          )}
        </div>
      </div>
    </button>
  )
}

export function ProjectProfileCard({ project }: ProjectProfileCardProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden transition-all duration-200 hover:shadow-md">
      {/* Header with gradient */}
      <div className="relative bg-gradient-to-br from-slate-50 via-slate-50 to-slate-100/80 px-6 py-5 border-b border-slate-200/80">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-white to-slate-50 border border-slate-200 shadow-sm flex items-center justify-center">
              <IconBuilding className="w-5 h-5 text-slate-700" stroke={2} />
            </div>
            <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-900">Company Profile</h2>
            <p className="text-[11px] text-slate-500 mt-0.5">Establishment information</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="space-y-6">
          {/* Primary Information Section */}
          <div className="space-y-4">
            {/* Name of Establishment - Highlighted */}
            <div className="group relative">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-slate-300 to-slate-200 rounded-full"></div>
              <div className="pl-4">
                <dt className="flex items-center gap-2 text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-2">
                  <div className="w-6 h-6 rounded-lg bg-slate-100 flex items-center justify-center">
                    <IconBuilding className="w-3.5 h-3.5 text-slate-600" stroke={2} />
                  </div>
                  Establishment Name
                </dt>
                <dd className="text-base font-semibold text-slate-900 leading-relaxed">
                  {project.name}
                </dd>
              </div>
            </div>

            {/* Grid layout for Managing Head, Contact, Business Nature */}
            <div className="grid grid-cols-1 gap-4 pt-2">
              {project.managingHead && (
                <div className="group flex items-start gap-3 p-3 rounded-lg bg-slate-50/50 border border-slate-200/50 transition-all duration-200 hover:bg-slate-50 hover:border-slate-300">
                  <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <IconUser className="w-4 h-4 text-slate-600" stroke={2} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <dt className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide mb-1">
                      Managing Head
                    </dt>
                    <dd className="text-sm font-medium text-slate-900">{project.managingHead}</dd>
                  </div>
                </div>
              )}

              {project.contactNumber && (
                <div className="group flex items-start gap-3 p-3 rounded-lg bg-slate-50/50 border border-slate-200/50 transition-all duration-200 hover:bg-slate-50 hover:border-slate-300">
                  <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <IconPhone className="w-4 h-4 text-slate-600" stroke={2} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <dt className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide mb-1">
                      Contact Number
                    </dt>
                    <dd className="text-sm font-medium text-slate-900">{project.contactNumber}</dd>
                  </div>
                </div>
              )}

              {project.natureOfBusiness && (
                <div className="group flex items-start gap-3 p-3 rounded-lg bg-slate-50/50 border border-slate-200/50 transition-all duration-200 hover:bg-slate-50 hover:border-slate-300">
                  <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <IconBriefcase className="w-4 h-4 text-slate-600" stroke={2} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <dt className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide mb-1">
                      Nature of Business
                    </dt>
                    <dd className="text-sm font-medium text-slate-900">
                      {project.natureOfBusiness}
                    </dd>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                Location
              </span>
            </div>
          </div>

          {/* Facility Address - Enhanced */}
          <div className="space-y-3">
            <dt className="flex items-center gap-2 text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
              <div className="w-6 h-6 rounded-lg bg-slate-100 flex items-center justify-center">
                <IconMapPin className="w-3.5 h-3.5 text-slate-600" stroke={2} />
              </div>
              Facility Address
            </dt>
            <dd>
              <div className="relative rounded-lg bg-gradient-to-br from-slate-50 to-slate-100/50 border border-slate-200 p-4 space-y-2.5">
                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-slate-100/50 to-transparent rounded-bl-full opacity-50"></div>

                <div className="relative space-y-2.5">
                  <div className="flex items-baseline gap-3">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider min-w-[90px]">
                      Region
                    </span>
                    <span className="text-sm font-semibold text-slate-900">{project.region}</span>
                  </div>

                  {project.city && (
                    <div className="flex items-baseline gap-3">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider min-w-[90px]">
                        City
                      </span>
                      <span className="text-sm font-semibold text-slate-900">{project.city}</span>
                    </div>
                  )}

                  {project.barangay && (
                    <div className="flex items-baseline gap-3">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider min-w-[90px]">
                        Barangay
                      </span>
                      <span className="text-sm font-medium text-slate-700">
                        {project.barangay}
                      </span>
                    </div>
                  )}

                  {project.streetAddress && (
                    <div className="flex items-baseline gap-3">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider min-w-[90px]">
                        Street
                      </span>
                      <span className="text-sm font-medium text-slate-700">
                        {project.streetAddress}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </dd>
          </div>

          {/* Reference Numbers Section */}
          {(project.hazardousWasteRef || project.permitToTransportRef) && (
            <>
              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-white px-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                    Reference Numbers
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                {project.hazardousWasteRef && (
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-lg bg-slate-100 flex items-center justify-center">
                        <IconHash className="w-3.5 h-3.5 text-slate-600" stroke={2} />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                        Hazardous Waste
                      </span>
                    </div>
                    <CopyableReferenceNumber
                      value={project.hazardousWasteRef}
                      label="HW Reference"
                    />
                  </div>
                )}

                {project.permitToTransportRef && (
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-lg bg-slate-100 flex items-center justify-center">
                        <IconTruck className="w-3.5 h-3.5 text-slate-600" stroke={2} />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                        Transport Permit
                      </span>
                    </div>
                    <CopyableReferenceNumber
                      value={project.permitToTransportRef}
                      label="PTT Reference"
                    />
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
