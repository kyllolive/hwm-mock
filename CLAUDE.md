# Claude Code Design System

## Onboarding Flow Styling Standards

This document defines the consistent styling patterns used across all onboarding pages (`/app/onboarding/*`).

### Page Layout Structure

```tsx
// Consistent outer container for all onboarding pages
<div className="max-w-5xl mx-auto py-12 px-16">{/* Page content */}</div>
```

**Key measurements:**

- Max width: `max-w-5xl` (896px)
- Vertical padding: `py-12` (48px top/bottom)
- Horizontal padding: `px-16` (64px left/right)

### Typography Hierarchy

#### Page Title (H1)

```tsx
<h1 className="text-3xl font-normal text-gray-900 mb-16">Page Title</h1>
```

- Font size: `text-3xl` (30px)
- Font weight: `font-normal` (400)
- Color: `text-gray-900`
- Bottom margin: `mb-16` (64px)

#### Section Title (H2)

```tsx
<h2 className="text-2xl font-medium text-gray-900 mb-8">Section Title</h2>
```

- Font size: `text-2xl` (24px)
- Font weight: `font-medium` (500)
- Color: `text-gray-900`
- Bottom margin: `mb-8` (32px)

#### Subsection Title (H3)

```tsx
<h3 className="text-lg font-medium text-gray-900">Subsection Title</h3>
```

- Font size: `text-lg` (18px)
- Font weight: `font-medium` (500)
- Color: `text-gray-900`

#### Form Labels

```tsx
<FormLabel className="text-sm font-medium text-gray-700">Field Name</FormLabel>
```

- Font size: `text-sm` (14px)
- Font weight: `font-medium` (500)
- Color: `text-gray-700`

#### Form Descriptions

```tsx
<FormDescription className="text-xs text-gray-500 mt-1">Helper text for the field</FormDescription>
```

- Font size: `text-xs` (12px)
- Color: `text-gray-500`
- Top margin: `mt-1` (4px)

### Card Components

#### Main Content Card

```tsx
<div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8">{/* Card content */}</div>
```

- Background: `bg-white`
- Border: `border border-gray-200` (1px solid)
- Border radius: `rounded-lg` (8px)
- Shadow: `shadow-sm`
- Padding: `p-8` (32px all sides)

### Spacing Standards

#### Vertical Spacing Between Cards

```tsx
<div className="space-y-12">{/* Cards with 48px gap between them */}</div>
```

- Between major sections: `space-y-12` (48px)

#### Vertical Spacing Within Cards

```tsx
<div className="space-y-8">{/* Form fields with 32px gap between them */}</div>
```

- Between form fields: `space-y-8` (32px)

#### Vertical Spacing for Subsections

```tsx
<div className="mb-8">{/* Section with 32px bottom margin */}</div>
```

- Bottom margin for sections: `mb-8` (32px)
- Bottom margin for subsection headers: `mb-6` (24px)

### Form Input Styling

```tsx
<Input className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500" />
```

- Top margin: `mt-1` (4px)
- Border color: `border-gray-300`
- Focus border: `focus:border-blue-500`
- Focus ring: `focus:ring-blue-500`

### Button Styling

#### Primary Button

```tsx
<Button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white">Button Text</Button>
```

#### Outline Button (Secondary)

```tsx
<Button variant="outline" className="px-6 py-2">
  Button Text
</Button>
```

### Color Palette

- **Primary Text:** `text-gray-900` (#111827)
- **Secondary Text:** `text-gray-700` (#374151)
- **Helper Text:** `text-gray-500` (#6B7280)
- **Border Color:** `border-gray-200` (#E5E7EB)
- **Background:** `bg-gray-50` (#F9FAFB)
- **Card Background:** `bg-white` (#FFFFFF)
- **Primary Action:** `bg-blue-600` (#2563EB)
- **Primary Hover:** `bg-blue-700` (#1D4ED8)

### Component-Specific Patterns

#### File Upload Cards (Documents Page)

```tsx
<div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8">
  <div className="flex items-start justify-between mb-8">
    <div>
      <h2 className="text-2xl font-medium text-gray-900 mb-2">Document Title</h2>
      <p className="text-xs text-gray-500 mt-1">Description</p>
    </div>
  </div>
  {/* File upload UI */}
</div>
```

#### Review Sections

```tsx
<div className="mb-8 last:mb-0">
  <div className="flex items-center justify-between mb-6">
    <h3 className="text-lg font-medium text-gray-900">Section Title</h3>
    <Link className="text-sm text-blue-600 hover:text-blue-700 hover:underline font-medium">
      Edit
    </Link>
  </div>
  <div className="bg-gray-50 rounded-sm p-5">{/* Section content */}</div>
</div>
```

### Navigation Buttons

Always place navigation buttons in a consistent footer:

```tsx
<div className="flex gap-4 pt-8">
  <Button variant="outline">Back</Button>
  <Button>Continue</Button>
</div>
```

### Development Mode Indicators

When `NEXT_PUBLIC_NODE_ENV === "development"`:

```tsx
// Badge for dev mode
<span className="px-2 py-1 text-xs font-semibold bg-yellow-100 text-yellow-800 rounded">
  DEV MODE
</span>

// Skip button
<Button variant="outline" onClick={handleSkip}>
  Skip (Dev)
</Button>
```

## Key Principles

1. **Consistency:** All onboarding pages use the same layout container, typography scale, and spacing system
2. **Hierarchy:** Clear visual hierarchy through font sizes (3xl → 2xl → lg → sm → xs)
3. **Breathing Room:** Generous spacing (48px between cards, 32px between fields)
4. **Subtle Borders:** Light gray borders (`border-gray-200`) for visual separation
5. **Accessibility:** Sufficient color contrast, clear focus states

## Quick Reference

| Element        | Class                                                      | Value                                       |
| -------------- | ---------------------------------------------------------- | ------------------------------------------- |
| Page container | `max-w-5xl mx-auto py-12 px-16`                            | 896px max, 48px v-padding, 64px h-padding   |
| H1             | `text-3xl font-normal mb-16`                               | 30px, weight 400, 64px bottom               |
| H2             | `text-2xl font-medium mb-8`                                | 24px, weight 500, 32px bottom               |
| H3             | `text-lg font-medium mb-6`                                 | 18px, weight 500, 24px bottom               |
| Card           | `bg-white border border-gray-200 rounded-lg shadow-sm p-8` | White, 1px border, 8px radius, 32px padding |
| Card spacing   | `space-y-12`                                               | 48px between cards                          |
| Field spacing  | `space-y-8`                                                | 32px between fields                         |

---

## Dashboard Design System

This section defines the modern, Vercel/Supabase-inspired styling patterns used in the dashboard (`/app/dashboard/*`).

### Design Philosophy

- **Minimalist & Clean**: Remove visual clutter, focus on content
- **Subtle Animations**: Micro-interactions for better UX
- **Consistent Icons**: Lucide React icons throughout (no emojis)
- **Widget-based Layout**: Smaller, focused components
- **Better Visual Hierarchy**: Strategic use of size, color, and spacing

### Dashboard Layout Structure

```tsx
// Main dashboard container with subtle background
<div className="min-h-screen bg-slate-50/50">
  <div className="max-w-7xl mx-auto p-6 space-y-6">{/* Dashboard content */}</div>
</div>
```

### Component Patterns

#### Welcome Header Widget

```tsx
// Gradient header with stats pills
<div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 p-8">
  {/* Time-based greeting */}
  <h1 className="text-2xl font-light text-slate-900">Good morning, Name</h1>

  {/* Stat pills */}
  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-full border border-slate-200">
    <Icon className="w-4 h-4 text-slate-600" />
    <span className="text-sm font-medium">Label</span>
    <span className="text-lg font-semibold">Value</span>
  </div>
</div>
```

#### Icon Action Cards

```tsx
// Hover-lift action buttons with shortcuts
<button className="group relative flex flex-col items-center justify-center p-6 bg-white rounded-xl border border-slate-200 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
  <span className="absolute top-2 right-2 text-[10px] font-mono text-slate-400 opacity-0 group-hover:opacity-100">
    ⌘N
  </span>
  <Icon className="w-5 h-5 text-slate-600 group-hover:text-slate-900 mb-2" />
  <span className="text-sm font-medium">Action</span>
</button>
```

#### Timeline Widget

```tsx
// Vertical timeline with priority dots
<div className="relative flex gap-3 group">
  {/* Timeline dot and line */}
  <div className="flex flex-col items-center">
    <div className="w-2 h-2 rounded-full bg-red-500 ring-4 ring-white" />
    <div className="w-0.5 h-full bg-slate-200" />
  </div>

  {/* Content card */}
  <div className="flex-1 p-3 rounded-lg bg-white border border-slate-200 group-hover:shadow-sm">
    {/* Timeline content */}
  </div>
</div>
```

#### Activity Feed Items

```tsx
// Activity with icon badges and user avatars
<div className="group flex items-start gap-3 p-3 rounded-lg bg-white border border-slate-200 hover:shadow-sm">
  {/* Activity icon */}
  <div className="w-7 h-7 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
    <Icon className="w-3.5 h-3.5" />
  </div>

  {/* User avatar */}
  <div className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center">
    <span className="text-[9px] font-medium">JD</span>
  </div>
</div>
```

#### Project Cards

```tsx
// Minimal project cards with progress rings
<div className="group relative bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md">
  {/* Project icon */}
  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
    <Building2 className="w-5 h-5 text-slate-600" />
  </div>

  {/* Progress ring */}
  <svg className="w-12 h-12 -rotate-90">
    <circle cx="24" cy="24" r="20" strokeWidth="3" className="text-slate-200" />
    <circle
      cx="24"
      cy="24"
      r="20"
      strokeWidth="3"
      strokeDasharray="126"
      className="text-blue-600"
    />
  </svg>

  {/* Status pills */}
  <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-emerald-50 text-emerald-600">
    <CheckCircle className="w-3 h-3" />
    <span className="text-xs font-medium">Approved</span>
  </div>
</div>
```

### Dashboard Color Palette

- **Background:** `bg-slate-50/50` (subtle gray background)
- **Cards:** `bg-white` with `border-slate-200`
- **Text Primary:** `text-slate-900`
- **Text Secondary:** `text-slate-700`
- **Text Tertiary:** `text-slate-500`
- **Success:** `text-emerald-600`, `bg-emerald-50`
- **Warning:** `text-amber-600`, `bg-amber-50`
- **Error:** `text-red-600`, `bg-red-50`
- **Info:** `text-blue-600`, `bg-blue-50`

### Icon System

Using Lucide React icons consistently:

- **Actions:** Plus, FileText, Calendar, MessageCircle
- **Status:** CheckCircle, Clock, AlertCircle, AlertTriangle
- **Navigation:** ChevronRight, MoreVertical, MoreHorizontal
- **Metrics:** TrendingUp, TrendingDown, Activity
- **Buildings:** Building2, Warehouse, Building

### Micro-interactions

```css
/* Hover lift effect */
hover:-translate-y-0.5

/* Smooth transitions */
transition-all duration-200

/* Opacity reveals */
opacity-0 group-hover:opacity-100

/* Shadow on hover */
hover:shadow-md

/* Color transitions */
hover:text-slate-900 transition-colors
```

### Dashboard Quick Reference

| Component      | Key Classes                                             | Description            |
| -------------- | ------------------------------------------------------- | ---------------------- |
| Background     | `bg-slate-50/50`                                        | Subtle gray background |
| Cards          | `bg-white rounded-xl border border-slate-200`           | Clean white cards      |
| Hover Effects  | `hover:shadow-md hover:-translate-y-0.5`                | Lift on hover          |
| Stat Pills     | `bg-white/80 backdrop-blur-sm rounded-full`             | Glass-morphism pills   |
| Timeline Dots  | `w-2 h-2 rounded-full ring-4 ring-white`                | Priority indicators    |
| Icon Badges    | `w-7 h-7 rounded-full flex items-center justify-center` | Activity type badges   |
| Progress Rings | `strokeDasharray` with calculated percentage            | Visual progress        |
| Status Pills   | `px-2 py-1 rounded-md` with type colors                 | Permit status          |

---

## Badge & Icon Component System

All badge and icon components are co-located in `/app/dashboard/components/badges.tsx` using **Tabler Icons**.

### Design Principles

1. **Neutral Application Types** - Icons and text use `text-slate-600` (no colored backgrounds)
2. **Colored Status Only** - Status badges use solid backgrounds (`*-600`) with white text
3. **Action-Based Activity** - Recent Activity shows action types (not statuses)
4. **Unified Status System** - All status types centralized in `badges.tsx`
5. **Minimal & Clean** - Small icons, subtle styling, clear hierarchy

---

### StatusBadge Component

Displays **colored status badges** with white text for proper contrast.

**All Status Types:**

```tsx
type ApplicationStatus =
  | "approved"
  | "pending"
  | "submitted"
  | "draft"
  | "expired"
  | "completed"
  | "failed"
  | "under review"
```

**Colors & Icons:**

- **Approved/Completed** - `bg-emerald-600 text-white` with IconCircleCheck
- **Pending** - `bg-amber-600 text-white` with IconClock
- **Submitted/Under Review** - `bg-blue-600 text-white` with IconFileText
- **Draft** - `bg-slate-400 text-white` with IconFilePencil
- **Expired/Failed** - `bg-red-600 text-white` with IconAlertCircle

**Usage:**

```tsx
import { StatusBadge } from "@/app/dashboard/components/badges"

<StatusBadge status="approved" size="sm" />
<StatusBadge status="pending" size="md" />
```

**Sizes:**

- `sm`: `px-1.5 py-0.5 text-[10px] gap-1`
- `md`: `px-2 py-1 text-xs gap-1.5`

**Where Used:**

- Permits Overview (shows application status)
- Transaction History (billing)
- Permit Status Cards (project details)
- All components that display status

---

### Utility Functions

The badges system also exports **3 utility functions** for custom implementations:

#### `getStatusIndicator(status: ApplicationStatus): string`

Returns symbol icons for minimal displays:

- ✓ (approved, completed)
- ○ (pending)
- ● (submitted, under review)
- · (draft)
- ! (expired, failed)

#### `getStatusColor(status: ApplicationStatus): string`

Returns Tailwind color classes:

- `text-emerald-600` (approved, completed)
- `text-amber-600` (pending)
- `text-blue-600` (submitted, under review)
- `text-slate-400` (draft)
- `text-red-600` (expired, failed)

#### `getProjectStatus(permits: PermitForStatus[]): { label: string; color: string }`

Computes overall project status from an array of permits:

- **Action Required** - Has expired/failed permits
- **Compliant** - All approved/completed
- **In Progress** - Has pending/submitted/under review
- **Draft** - None of the above

**Usage Example:**

```tsx
import {
  getStatusIndicator,
  getStatusColor,
  getProjectStatus,
} from "@/app/dashboard/components/badges"

// Minimal display with symbols
<span className={getStatusColor(permit.status)}>{getStatusIndicator(permit.status)}</span>

// Project status computation
const projectStatus = getProjectStatus(project.permits)
<span className={projectStatus.color}>{projectStatus.label}</span>
```

---

### ApplicationBadge Component

Displays **neutral application type badges** (no colored backgrounds).

**Supported Types:**

```tsx
type ApplicationType = "ecc" | "pto" | "discharge" | "hazwaste" | "hazwasteid" | "dp"
```

**Styling:**

- Text color: `text-slate-600 dark:text-slate-400`
- No background color
- Tabler icons (neutral colored)

**Icons:**

- **ECC** - IconCircleCheck
- **PTO** - IconClock
- **Discharge/DP** - IconFileText
- **Hazwaste** - IconFileText

**Usage:**

```tsx
import { ApplicationBadge } from "@/app/dashboard/components/badges"

<ApplicationBadge type="ecc" size="sm" />
<ApplicationBadge type="pto" size="md" />
```

**Where Used:**

- Permits Overview (with StatusBadge)
- My Projects (without status)

---

### ActionBadge Component

Displays **minimal action type badges** for activity feeds.

**6 Action Types:**

```tsx
type ActionType = "created" | "updated" | "deleted" | "uploaded" | "submitted" | "approved"
```

**Styling:**

- Background: `bg-slate-50`
- Text: `text-slate-500`
- Border: `border-slate-200`
- Very small and subtle

**Icons:**

- **Created** - IconPlus
- **Updated** - IconEdit
- **Deleted** - IconTrash
- **Uploaded** - IconUpload
- **Submitted** - IconSend
- **Approved** - IconCircleCheck

**Usage:**

```tsx
import { ActionBadge } from "@/app/dashboard/components/badges"

<ActionBadge action="uploaded" size="sm" />
<ActionBadge action="approved" size="sm" />
```

**Where Used:**

- Recent Activity (replaces StatusBadge)

---

### Component Design Decisions & Usage Patterns

#### Permits Overview

```tsx
// Shows: Application Type (neutral) + Status (colored)
<ApplicationBadge type="ecc" size="md" />
<StatusBadge status="approved" size="sm" />
```

#### My Projects

```tsx
// Shows: Application Type ONLY (no status)
<ApplicationBadge type="pto" size="sm" />
```

#### Recent Activity

```tsx
// Shows: Neutral icon + Action badge (minimal)
<div className="w-7 h-7 rounded-full bg-slate-100 text-slate-600">
  <Icon size={14} stroke={2} />
</div>
<ActionBadge action="uploaded" size="sm" />
```

#### Project List Item (Minimal Display)

```tsx
// Shows: Permit type + status symbol (space-efficient)
import { getStatusIndicator, getStatusColor } from "@/app/dashboard/components/badges"

<div className="flex items-center gap-1 px-2 py-1 bg-slate-50 border border-slate-200 rounded text-[11px]">
  <span className="font-medium text-slate-700">{permit.type}</span>
  <span className={getStatusColor(permit.status as ApplicationStatus)}>
    {getStatusIndicator(permit.status as ApplicationStatus)}
  </span>
</div>
```

#### Transaction History

```tsx
// Shows: Status badge in table cells
<StatusBadge status={transaction.status as ApplicationStatus} size="sm" />
```

#### Permit Status Card

```tsx
// Shows: Status badge at top of card
const mapStatus = (status: string): ApplicationStatus => {
  const statusMap: Record<string, ApplicationStatus> = {
    "Approved": "approved",
    "Under Review": "under review",
    "Draft": "draft",
    "Expired": "expired",
  }
  return statusMap[status] || "pending"
}

<StatusBadge status={mapStatus(permit.status)} size="md" />
```

### Type Standardization

All mock data files now use the unified `ApplicationStatus` type:

```tsx
// In mock-data.ts files
import type { ApplicationStatus } from "@/app/dashboard/components/badges"

export interface Permit {
  type: string
  status: ApplicationStatus
  // ...
}
```

---

### Card Layout Patterns

All dashboard cards follow a **compact, Vercel-inspired** layout:

```tsx
// Individual card-based items (not parent containers)
<div className="space-y-1.5">
  {items.map((item) => (
    <div className="bg-white border border-slate-200 rounded-lg p-3 hover:shadow-sm">
      {/* Card content */}
    </div>
  ))}
</div>
```

**Key measurements:**

- Card padding: `p-3` (12px)
- Card gap: `space-y-1.5` (6px)
- Border radius: `rounded-lg` (8px)
- Icon size: `w-7 h-7` (28px)
- Font sizes: `text-sm`, `text-[11px]`, `text-[10px]`

**No parent containers** - Cards are individual items, not wrapped in a parent card.

---

---

## Badge System Architecture Summary

### Single Source of Truth

All status, application type, and action badges are centralized in `/app/dashboard/components/badges.tsx`:

**Exports:**
- `StatusBadge` - Colored status badges (8 types)
- `ApplicationBadge` - Neutral application type badges (6 types)
- `ActionBadge` - Minimal action badges (6 types)
- `getStatusIndicator()` - Symbol icons utility
- `getStatusColor()` - Color classes utility
- `getProjectStatus()` - Status computation utility
- `ApplicationStatus` type - Unified status type
- `ApplicationType` type - Application types
- `ActionType` type - Action types
- `PermitForStatus` interface - For status computation

**Components Using Badge System:**
- `/dashboard/components/permits-table.tsx` - StatusBadge + ApplicationBadge
- `/dashboard/components/projects-section.tsx` - ApplicationBadge
- `/dashboard/components/recent-activity.tsx` - ActionBadge
- `/dashboard/projects/components/project-list-item.tsx` - getStatusIndicator + getStatusColor + getProjectStatus
- `/dashboard/billing/components/transaction-history.tsx` - StatusBadge
- `/dashboard/projects/[id]/components/permit-status-card.tsx` - StatusBadge

**Mock Data Files:**
- `/dashboard/mock-data.ts` - Uses ApplicationStatus
- `/dashboard/projects/mock-data.ts` - Uses ApplicationStatus

**Benefits:**
- ✓ Consistent colors, icons, and styling
- ✓ Single place to update badge logic
- ✓ Full TypeScript type safety
- ✓ Reusable across all dashboard pages

---

**Last Updated:** 2025-01-09
