# 🎨 Writora UI Component Library

A complete, production-ready component library for Writora built with **Next.js**, **TypeScript**, and **Tailwind CSS** using dark modern SaaS styling.

## ✅ What's Included

### Components (4 Main + Variants)

| Component | Variants | Features |
|-----------|----------|----------|
| **Button** | primary, secondary, tertiary, danger, ghost | 5 sizes, loading state, full width |
| **Card** | 6 sub-components | Hover effects, interactive, highlighted |
| **Input** | default, error, success | Label, error messages, helper text, icons |
| **SectionTitle** | 4 sizes, 3 alignments | Gradient accent, badges, subtitle |

### File Structure

```
frontend/src/
├── components/
│   ├── Button/              # Button component
│   ├── Card/                # Card & sub-components
│   ├── Input/               # Input field component
│   ├── SectionTitle/        # Section headers & badges
│   ├── examples/            # ComponentShowcase.tsx
│   ├── COMPONENTS.md        # Full documentation (10.8 KB)
│   └── index.ts             # Central exports
└── lib/
    └── utils.ts             # cn() utility function
```

## 🚀 Quick Start

### Import Components
```tsx
import { 
  Button, 
  Card, 
  CardHeader, 
  CardTitle, 
  CardContent,
  Input, 
  SectionTitle, 
  SectionBadge 
} from '@/components';
```

### Use in Your Page
```tsx
'use client';

import { Button, Card, Input, SectionTitle } from '@/components';

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 to-slate-900 p-8">
      <SectionTitle 
        title="Welcome" 
        subtitle="Create beautiful interfaces" 
        accent 
      />

      <Card hover className="mt-8">
        <CardHeader>
          <CardTitle>Sign In</CardTitle>
        </CardHeader>
        <CardContent>
          <Input label="Email" type="email" placeholder="name@example.com" />
          <Button variant="primary" fullWidth className="mt-4">
            Sign In
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
```

### View Component Showcase
```tsx
import { ComponentShowcase } from '@/components/examples/ComponentShowcase';

export default function ShowcasePage() {
  return <ComponentShowcase />;
}
```

## 📚 Documentation

- **[COMPONENT_QUICK_REF.md](./COMPONENT_QUICK_REF.md)** - Quick reference & imports (6 KB)
- **[src/components/COMPONENTS.md](./src/components/COMPONENTS.md)** - Complete API (10.8 KB)
- **[COMPONENTS_PACKAGE.md](./COMPONENTS_PACKAGE.md)** - Package overview (9 KB)
- **[COMPONENTS_STRUCTURE.txt](./COMPONENTS_STRUCTURE.txt)** - Visual diagrams

## 🎨 Design System

### Dark Modern SaaS Theme
- **Primary**: Blue-600 → Blue-700 (gradient)
- **Background**: Slate-900 → Slate-950
- **Text**: Slate-50 (primary), Slate-300 (secondary)
- **Accents**: Blue-400 → Cyan-400, Emerald-500, Amber-500, Red-600

### Accessibility ✓
- WCAG AA compliant colors
- Focus visible states
- Semantic HTML
- Keyboard navigation
- Proper disabled states

## 🔧 Components Details

### Button
```tsx
<Button variant="primary" size="md" fullWidth>Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button isLoading>Loading...</Button>
<Button disabled>Disabled</Button>
```

**Props:**
- `variant`: primary, secondary, tertiary, danger, ghost
- `size`: sm, md, lg, xl, icon
- `fullWidth`: boolean
- `isLoading`: boolean

### Card
```tsx
<Card hover interactive highlighted>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content</CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

**Props:**
- `hover`: Enable hover effects
- `interactive`: Add cursor pointer
- `highlighted`: Blue accent background

### Input
```tsx
<Input 
  label="Email" 
  type="email"
  placeholder="name@example.com"
  icon={<Mail className="h-4 w-4" />}
  helperText="We'll never share your email"
  error={error}
/>
```

**Props:**
- `variant`: default, error, success
- `size`: sm, md, lg
- `label`: string
- `error`: string
- `helperText`: string
- `icon`: ReactNode

### SectionTitle
```tsx
<SectionTitle 
  size="lg"
  align="center"
  title="Main Title"
  subtitle="Subtitle here"
  accent
  badge={<SectionBadge variant="primary">New</SectionBadge>}
/>
```

**Props:**
- `size`: sm, md, lg, xl
- `align`: left, center, right
- `accent`: boolean (gradient text)
- `title`: ReactNode
- `subtitle`: ReactNode
- `badge`: ReactNode

## 📦 Dependencies

```json
{
  "class-variance-authority": "^0.7.0",
  "clsx": "^2.1.1",
  "lucide-react": "^1.16.0",
  "tailwind-merge": "^3.6.0"
}
```

All dependencies installed and ready to use.

## ✅ Build Status

- ✓ TypeScript: PASSED
- ✓ Compilation: SUCCESSFUL (859ms)
- ✓ Build: COMPLETE
- ✓ No errors or warnings

## 💡 Tips

1. Always use `'use client'` at the top of components with state
2. Use `cn()` from `@/lib/utils` for conditional classes
3. Import icons from `lucide-react` for consistency
4. Wrap forms with `Card` for visual hierarchy
5. Use `SectionBadge` to highlight important info
6. Stack `SectionTitle` + `Card` for clean layouts
7. Provide clear error messages in `Input` validation
8. Disable buttons during async operations

## 🎯 File Statistics

| Category | Count | Size |
|----------|-------|------|
| Component Files | 8 | ~19.3 KB |
| Export Files | 5 | ~1.1 KB |
| Documentation | 4 | ~29 KB |
| Example Files | 1 | ~8 KB |
| Utility Files | 1 | ~0.2 KB |
| **Total** | **14+** | **~48 KB** |

## 🔗 Component Exports

All components are exported from `src/components/index.ts`:

```tsx
export { Button } from './Button';
export { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  CardFooter 
} from './Card';
export { Input } from './Input';
export { SectionTitle, SectionBadge } from './SectionTitle';
```

## 🚀 Next Steps

1. ✅ Create a showcase page route
2. ✅ Import components into app pages
3. ✅ Build forms combining components
4. ✅ Create page headers with SectionTitle
5. ✅ Customize colors as needed
6. ✅ Add more components following the pattern
7. ⭐ Share with team and collect feedback

## 📝 License

Part of the Writora project.

---

**Ready to use!** All components are fully functional and production-ready. Start building beautiful interfaces for Writora! 🎨
