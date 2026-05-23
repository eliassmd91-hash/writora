# Writora UI Components Library

A modern, reusable component library built with Next.js, TypeScript, and Tailwind CSS. Designed with dark modern SaaS styling using gradient accents and accessible interactions.

## 📁 Folder Structure

```
src/
├── components/
│   ├── Button/
│   │   ├── Button.tsx          # Button component with CVA variants
│   │   └── index.ts            # Export file
│   ├── Card/
│   │   ├── Card.tsx            # Card and sub-components
│   │   └── index.ts            # Export file
│   ├── Input/
│   │   ├── Input.tsx           # Input field component
│   │   └── index.ts            # Export file
│   ├── SectionTitle/
│   │   ├── SectionTitle.tsx    # Section title & badge components
│   │   └── index.ts            # Export file
│   ├── examples/
│   │   ├── ComponentShowcase.tsx  # Full component showcase
│   │   └── README.md             # Usage examples
│   └── index.ts                # Central export file
└── lib/
    └── utils.ts                # Utility functions (cn, etc.)
```

## 🎨 Components

### 1. Button Component

A versatile button component with multiple variants and sizes.

**Features:**
- 5 variants: primary, secondary, tertiary, danger, ghost
- 5 sizes: sm, md, lg, xl, icon
- Loading state with spinner
- Full width option
- Gradient background on primary variant
- Disabled state support
- Focus ring accessibility

**Props:**
```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'icon';
  fullWidth?: boolean;
  isLoading?: boolean;
  children: React.ReactNode;
}
```

**Usage:**
```tsx
import { Button } from '@/components';

export function Example() {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <>
      <Button variant="primary">Click me</Button>
      <Button variant="secondary" size="lg" fullWidth>
        Secondary Large
      </Button>
      <Button
        variant="danger"
        isLoading={isLoading}
        onClick={() => setIsLoading(true)}
      >
        Delete
      </Button>
    </>
  );
}
```

### 2. Card Component

A flexible card component with composable sub-components.

**Main Component Props:**
```typescript
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;           // Enable hover effects
  interactive?: boolean;     // Add cursor pointer
  highlighted?: boolean;     // Blue accent background
  children: React.ReactNode;
}
```

**Sub-Components:**
- `Card` - Main container
- `CardHeader` - Header section
- `CardTitle` - Title element
- `CardDescription` - Description text
- `CardContent` - Content wrapper
- `CardFooter` - Footer with divider

**Usage:**
```tsx
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components';

export function Example() {
  return (
    <Card hover highlighted>
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Subtitle here</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Card content goes here</p>
      </CardContent>
      <CardFooter>
        <Button variant="secondary" size="sm">Cancel</Button>
        <Button variant="primary" size="sm">Confirm</Button>
      </CardFooter>
    </Card>
  );
}
```

### 3. Input Component

A comprehensive form input component with validation states.

**Features:**
- Label and helper text
- Error state with validation message
- Icon support (left-aligned)
- 3 validation states: default, error, success
- 3 sizes: sm, md, lg
- Disabled state
- Focus ring styling

**Props:**
```typescript
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: 'default' | 'error' | 'success';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
}
```

**Usage:**
```tsx
import { Input } from '@/components';
import { Mail } from 'lucide-react';

export function Example() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  return (
    <>
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        icon={<Mail className="h-4 w-4" />}
        helperText="We'll never share your email"
        error={error}
      />

      <Input
        label="Password"
        type="password"
        placeholder="Enter password"
        helperText="Must be at least 8 characters"
      />

      <Input
        label="Username"
        error="Username already taken"
        defaultValue="john_doe"
      />
    </>
  );
}
```

### 4. SectionTitle Component

Section headers with flexible styling options.

**Features:**
- 4 sizes: sm, md, lg, xl
- 3 alignments: left, center, right
- Gradient accent text option
- Optional subtitle
- Badge support
- Custom children support

**Props:**
```typescript
interface SectionTitleProps extends React.HTMLAttributes<HTMLDivElement> {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  badge?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  align?: 'left' | 'center' | 'right';
  accent?: boolean;
  children?: React.ReactNode;
}
```

**SectionBadge Props:**
```typescript
interface SectionBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  children: React.ReactNode;
}
```

**Usage:**
```tsx
import { SectionTitle, SectionBadge } from '@/components';

export function Example() {
  return (
    <>
      <SectionTitle
        title="Main Section"
        subtitle="This is a subtitle"
        accent
        size="lg"
        badge={<SectionBadge variant="primary">New</SectionBadge>}
      />

      <SectionTitle
        title="Centered Section"
        size="md"
        align="center"
        subtitle="Centered with a badge"
        badge={<SectionBadge variant="success">Updated</SectionBadge>}
      />
    </>
  );
}
```

## 🎯 Design System

### Color Palette (Dark Mode SaaS)

- **Primary**: Blue-600 to Blue-700 (gradient)
- **Background**: Slate-900 to Slate-950
- **Borders**: Slate-700
- **Text**: Slate-50 (primary), Slate-300 (secondary), Slate-400 (tertiary)
- **Accent**: Blue-400 to Cyan-400 (gradient)
- **States**:
  - Success: Emerald-500
  - Warning: Amber-500
  - Danger: Red-600

### Typography

- **Headings**: Font-bold with tracking-tight
- **Body**: Font-medium/regular with appropriate sizing
- **Labels**: Font-medium, text-sm
- **Helper Text**: Font-regular, text-xs

### Spacing

Standard Tailwind spacing scale (4px base unit):
- Compact: px-3/4
- Default: px-4/6
- Loose: px-8

### Shadows

- Default: shadow-xl
- Hover: shadow-2xl (cards) or shadow-xl (buttons)
- Colored: shadow-blue-900/20 (accent)

## 🚀 Getting Started

### Installation

All dependencies are already installed:

```bash
npm install
```

Required packages:
- `class-variance-authority` - Component variant management
- `clsx` - Conditional class merging
- `tailwind-merge` - Merge Tailwind classes
- `lucide-react` - Icon library

### Basic Usage

```tsx
'use client';

import { Button, Card, CardContent, Input, SectionTitle } from '@/components';

export default function Page() {
  return (
    <div className="p-8 bg-gradient-to-br from-slate-950 to-slate-900 min-h-screen">
      <SectionTitle
        title="Welcome to Writora"
        accent
        subtitle="Create beautiful components"
      />

      <Card hover className="mt-8">
        <CardContent>
          <Input label="Name" placeholder="Enter your name" />
          <Button className="mt-4">Submit</Button>
        </CardContent>
      </Card>
    </div>
  );
}
```

### View Component Showcase

A complete showcase of all components is available at:

```tsx
import { ComponentShowcase } from '@/components/examples/ComponentShowcase';

export default function ShowcasePage() {
  return <ComponentShowcase />;
}
```

## 🎨 Styling Guidelines

### Class Merging with `cn()`

Use the `cn()` utility to merge Tailwind classes safely:

```tsx
import { cn } from '@/lib/utils';

export function CustomButton({ className, ...props }) {
  return (
    <button className={cn('px-4 py-2 rounded', className)} {...props} />
  );
}
```

### CVA Variants

Components use Class Variance Authority for variant management:

```tsx
const buttonVariants = cva(
  'base classes here',
  {
    variants: {
      variant: {
        primary: 'primary classes',
        secondary: 'secondary classes',
      },
      size: {
        sm: 'small classes',
        md: 'medium classes',
      },
    },
  }
);
```

## ♿ Accessibility

All components follow accessibility best practices:

- **Focus States**: Visible focus rings on all interactive elements
- **Disabled States**: Proper visual and functional disabled styling
- **Semantic HTML**: Proper element usage (button, input, h2, etc.)
- **ARIA Attributes**: Labels, descriptions, and roles where needed
- **Keyboard Navigation**: Full keyboard support for all components
- **Color Contrast**: WCAG AA compliant color combinations
- **Reduced Motion**: Components respect prefers-reduced-motion

## 🔧 Customization

### Creating Custom Variants

Extend components by creating wrapper components:

```tsx
import { Button } from '@/components';

export function SuccessButton(props) {
  return (
    <Button
      variant="primary"
      className="bg-gradient-to-r from-emerald-600 to-emerald-700"
      {...props}
    />
  );
}
```

### Modifying Colors

Update colors in component files or create theme variants:

```tsx
const cardVariants = cva(
  'base',
  {
    variants: {
      theme: {
        light: 'bg-white border-slate-300',
        dark: 'bg-slate-900 border-slate-700',
      },
    },
  }
);
```

## 📦 Export Structure

All components are exported from `src/components/index.ts`:

```tsx
// From single component
import { Button } from '@/components';

// From sub-components
import { Card, CardHeader, CardTitle } from '@/components';

// All at once
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Input,
  SectionTitle,
  SectionBadge,
} from '@/components';
```

## 🐛 Troubleshooting

### Components not styling properly

1. Ensure Tailwind CSS is configured in `tailwind.config.ts`
2. Check that `@/lib/utils.ts` exports the `cn()` function
3. Verify all dependencies are installed: `npm install`

### Type errors with CVA

Make sure `class-variance-authority` is installed:

```bash
npm install class-variance-authority
```

### Icons not showing

Ensure `lucide-react` is installed and imported correctly:

```tsx
import { Mail, AlertCircle, CheckCircle } from 'lucide-react';
```

## 📝 License

Part of the Writora project.
