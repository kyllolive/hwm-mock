# Claude Code Design System

## Onboarding Flow Styling Standards

This document defines the consistent styling patterns used across all onboarding pages (`/app/onboarding/*`).

### Page Layout Structure

```tsx
// Consistent outer container for all onboarding pages
<div className="max-w-5xl mx-auto py-12 px-16">
  {/* Page content */}
</div>
```

**Key measurements:**
- Max width: `max-w-5xl` (896px)
- Vertical padding: `py-12` (48px top/bottom)
- Horizontal padding: `px-16` (64px left/right)

### Typography Hierarchy

#### Page Title (H1)
```tsx
<h1 className="text-3xl font-normal text-gray-900 mb-16">
  Page Title
</h1>
```
- Font size: `text-3xl` (30px)
- Font weight: `font-normal` (400)
- Color: `text-gray-900`
- Bottom margin: `mb-16` (64px)

#### Section Title (H2)
```tsx
<h2 className="text-2xl font-medium text-gray-900 mb-8">
  Section Title
</h2>
```
- Font size: `text-2xl` (24px)
- Font weight: `font-medium` (500)
- Color: `text-gray-900`
- Bottom margin: `mb-8` (32px)

#### Subsection Title (H3)
```tsx
<h3 className="text-lg font-medium text-gray-900">
  Subsection Title
</h3>
```
- Font size: `text-lg` (18px)
- Font weight: `font-medium` (500)
- Color: `text-gray-900`

#### Form Labels
```tsx
<FormLabel className="text-sm font-medium text-gray-700">
  Field Name
</FormLabel>
```
- Font size: `text-sm` (14px)
- Font weight: `font-medium` (500)
- Color: `text-gray-700`

#### Form Descriptions
```tsx
<FormDescription className="text-xs text-gray-500 mt-1">
  Helper text for the field
</FormDescription>
```
- Font size: `text-xs` (12px)
- Color: `text-gray-500`
- Top margin: `mt-1` (4px)

### Card Components

#### Main Content Card
```tsx
<div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8">
  {/* Card content */}
</div>
```
- Background: `bg-white`
- Border: `border border-gray-200` (1px solid)
- Border radius: `rounded-lg` (8px)
- Shadow: `shadow-sm`
- Padding: `p-8` (32px all sides)

### Spacing Standards

#### Vertical Spacing Between Cards
```tsx
<div className="space-y-12">
  {/* Cards with 48px gap between them */}
</div>
```
- Between major sections: `space-y-12` (48px)

#### Vertical Spacing Within Cards
```tsx
<div className="space-y-8">
  {/* Form fields with 32px gap between them */}
</div>
```
- Between form fields: `space-y-8` (32px)

#### Vertical Spacing for Subsections
```tsx
<div className="mb-8">
  {/* Section with 32px bottom margin */}
</div>
```
- Bottom margin for sections: `mb-8` (32px)
- Bottom margin for subsection headers: `mb-6` (24px)

### Form Input Styling

```tsx
<Input
  className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
/>
```
- Top margin: `mt-1` (4px)
- Border color: `border-gray-300`
- Focus border: `focus:border-blue-500`
- Focus ring: `focus:ring-blue-500`

### Button Styling

#### Primary Button
```tsx
<Button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white">
  Button Text
</Button>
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
      <h2 className="text-2xl font-medium text-gray-900 mb-2">
        Document Title
      </h2>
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
  <div className="bg-gray-50 rounded-sm p-5">
    {/* Section content */}
  </div>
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

| Element | Class | Value |
|---------|-------|-------|
| Page container | `max-w-5xl mx-auto py-12 px-16` | 896px max, 48px v-padding, 64px h-padding |
| H1 | `text-3xl font-normal mb-16` | 30px, weight 400, 64px bottom |
| H2 | `text-2xl font-medium mb-8` | 24px, weight 500, 32px bottom |
| H3 | `text-lg font-medium mb-6` | 18px, weight 500, 24px bottom |
| Card | `bg-white border border-gray-200 rounded-lg shadow-sm p-8` | White, 1px border, 8px radius, 32px padding |
| Card spacing | `space-y-12` | 48px between cards |
| Field spacing | `space-y-8` | 32px between fields |

---

**Last Updated:** 2025-10-08
