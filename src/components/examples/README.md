# Writora UI Components - Examples

This folder contains example implementations of Writora's reusable UI components.

## ComponentShowcase.tsx

A comprehensive showcase page displaying all available components with various configurations:

### Components Demonstrated:

1. **Button Component**
   - Primary variant
   - Secondary variant
   - Tertiary variant
   - Danger variant
   - Ghost variant
   - Different sizes (sm, md, lg, xl)
   - Full width variant
   - Loading state

2. **Card Component**
   - Basic cards with title and description
   - Hover effects
   - Highlighted cards
   - Interactive cards
   - Cards with footers and actions

3. **Input Component**
   - Email input with icon
   - Password input
   - Success state
   - Error state with validation message
   - Disabled state
   - Helper text

4. **SectionTitle Component**
   - Different sizes (sm, md, lg, xl)
   - Text alignment (left, center, right)
   - Subtitle support
   - Badge support
   - Gradient accent effect

5. **SectionBadge Component**
   - Default variant
   - Primary variant
   - Success variant
   - Warning variant
   - Danger variant

## Usage

To view the showcase:

```tsx
import { ComponentShowcase } from '@/components/examples/ComponentShowcase';

export default function ShowcasePage() {
  return <ComponentShowcase />;
}
```

## Styling

All components use:
- **Tailwind CSS** for styling
- **Dark Modern SaaS Theme** with slate grays and blue accents
- **Class Variance Authority (CVA)** for variant management
- **Lucide React** icons

## Accessibility

Components include:
- Focus visible states
- Disabled states
- ARIA-compatible structure
- Semantic HTML
- Keyboard navigation support
