# Quick Reference: Writora UI Components

## Component Imports

```tsx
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

## Button

```tsx
// Variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="tertiary">Tertiary</Button>
<Button variant="danger">Danger</Button>
<Button variant="ghost">Ghost</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
<Button size="xl">Extra Large</Button>
<Button size="icon">Icon</Button>

// Other props
<Button fullWidth>Full Width</Button>
<Button disabled>Disabled</Button>
<Button isLoading>Loading...</Button>
```

## Card

```tsx
// Basic card
<Card>
  <CardContent>Card content</CardContent>
</Card>

// With header
<Card hover>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>

// With footer
<Card highlighted interactive>
  <CardHeader>
    <CardTitle>Confirm Action</CardTitle>
  </CardHeader>
  <CardContent>Are you sure?</CardContent>
  <CardFooter>
    <Button variant="secondary">Cancel</Button>
    <Button variant="primary">Confirm</Button>
  </CardFooter>
</Card>

// Props
<Card
  hover           // Enable hover effects
  interactive     // Add cursor pointer
  highlighted     // Blue accent background
/>
```

## Input

```tsx
// Basic
<Input label="Email" type="email" placeholder="name@example.com" />

// With icon
import { Mail } from 'lucide-react';

<Input
  label="Email"
  icon={<Mail className="h-4 w-4" />}
  type="email"
/>

// With validation
<Input
  label="Username"
  error="Username already taken"
  value="john_doe"
/>

<Input
  label="Password"
  helperText="Must be 8+ characters"
/>

// States
<Input variant="default" />
<Input variant="success" />
<Input variant="error" error="Field is required" />
<Input disabled />

// Sizes
<Input size="sm" />
<Input size="md" />
<Input size="lg" />
```

## SectionTitle

```tsx
// Basic
<SectionTitle title="Main Title" />

// With subtitle
<SectionTitle
  title="Features"
  subtitle="Explore what we offer"
/>

// With badge
<SectionTitle
  title="New Features"
  badge={<SectionBadge variant="primary">New</SectionBadge>}
/>

// Sizes
<SectionTitle title="Title" size="sm" />
<SectionTitle title="Title" size="md" />
<SectionTitle title="Title" size="lg" />
<SectionTitle title="Title" size="xl" />

// Alignment
<SectionTitle title="Title" align="left" />
<SectionTitle title="Title" align="center" />
<SectionTitle title="Title" align="right" />

// With gradient
<SectionTitle title="Gradient Title" accent />

// All together
<SectionTitle
  size="lg"
  align="center"
  title="Welcome to Writora"
  subtitle="Create beautiful components"
  accent
  badge={<SectionBadge variant="primary">v2.0</SectionBadge>}
/>
```

## SectionBadge

```tsx
// Variants
<SectionBadge variant="default">Default</SectionBadge>
<SectionBadge variant="primary">Primary</SectionBadge>
<SectionBadge variant="success">Success</SectionBadge>
<SectionBadge variant="warning">Warning</SectionBadge>
<SectionBadge variant="danger">Danger</SectionBadge>
```

## Complete Example

```tsx
'use client';

import { useState } from 'react';
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  Input,
  SectionTitle,
  SectionBadge,
} from '@/components';
import { Mail, Lock } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 to-slate-900 flex items-center justify-center p-4">
      <Card className="w-full max-w-md" hover>
        <CardHeader>
          <SectionTitle
            title="Welcome Back"
            subtitle="Sign in to your account"
            accent
          />
        </CardHeader>

        <CardContent>
          <div className="space-y-4">
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail className="h-4 w-4" />}
              placeholder="name@example.com"
            />

            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<Lock className="h-4 w-4" />}
              placeholder="••••••••"
            />
          </div>
        </CardContent>

        <CardFooter>
          <Button variant="tertiary" disabled={isLoading} fullWidth>
            Forgot password?
          </Button>
          <Button
            variant="primary"
            fullWidth
            isLoading={isLoading}
            onClick={() => setIsLoading(!isLoading)}
          >
            Sign In
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
```

## Tips

1. **Always use 'use client'** at the top of components with state or event handlers
2. **Use the `cn()` utility** to merge Tailwind classes conditionally
3. **Import icons from lucide-react** for consistent iconography
4. **Wrap forms with Card** for better visual hierarchy
5. **Use SectionBadge** to highlight important information
6. **Stack SectionTitle + Card** for clean page layouts
7. **Disable buttons during async operations** to prevent double-clicks
8. **Provide clear error messages** in Input validation

## File Structure Reference

```
frontend/src/
├── components/
│   ├── Button/Button.tsx
│   ├── Card/Card.tsx
│   ├── Input/Input.tsx
│   ├── SectionTitle/SectionTitle.tsx
│   ├── examples/ComponentShowcase.tsx
│   ├── COMPONENTS.md (full docs)
│   └── index.ts (exports)
└── lib/
    └── utils.ts (cn function)
```
