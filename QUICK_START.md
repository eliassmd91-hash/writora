# ⚡ Quick Start Guide

## 🎯 In 3 Minutes

```bash
# 1. Open terminal and navigate
cd /Users/eliazsmd/writora/frontend

# 2. Start the dev server
npm run dev

# 3. Open in browser
# Visit: http://localhost:3000
```

That's it! You now have:
- ✅ Development server running
- ✅ Hot reload enabled
- ✅ All components ready
- ✅ Dark modern SaaS theme applied

## 📦 What's Available

### Components Ready to Import
```tsx
import { 
  Button,
  Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter,
  Input,
  SectionTitle, SectionBadge
} from '@/components';
```

### 4 Main Components
- **Button** - 5 variants, 5 sizes, loading states
- **Card** - Composable with sub-components
- **Input** - Validation states, icons, labels
- **SectionTitle** - Flexible sizing and styling

## 💻 Use in Your Pages

Edit any file in `frontend/src/app/`:

```tsx
'use client';  // Important!

import { Button, Card } from '@/components';

export default function Page() {
  return (
    <Card hover>
      <Button variant="primary">Click me</Button>
    </Card>
  );
}
```

Save → Browser auto-updates instantly!

## 🎨 View Component Showcase

Edit `frontend/src/app/page.tsx`:

```tsx
'use client';
import { ComponentShowcase } from '@/components/examples/ComponentShowcase';
export default ComponentShowcase;
```

Then visit http://localhost:3000 to see all components!

## 📁 Key Folders

```
frontend/
├── src/
│   ├── components/      ← UI components here
│   ├── app/             ← Your pages here
│   └── lib/
└── HOW_TO_RUN.md        ← Detailed instructions
```

## ⌨️ Common Commands

| Command | Result |
|---------|--------|
| `npm run dev` | Start dev server (port 3000) |
| `npm run build` | Build for production |
| `npm start` | Run production build |
| `npm run lint` | Check code quality |
| `Ctrl + C` | Stop server |

## 🆘 Troubleshooting

**Port 3000 in use?**
```bash
npm run dev -- -p 3001
```

**Components not found?**
```bash
npm install
npm run dev
```

**TypeScript errors?**
```bash
npm run lint
```

## 📚 Full Documentation

- `HOW_TO_RUN.md` - Detailed run guide
- `README_COMPONENTS.md` - Component overview
- `COMPONENT_QUICK_REF.md` - Code examples
- `src/components/COMPONENTS.md` - Complete API

## ✨ Features

✓ Full TypeScript support
✓ Dark modern SaaS theme
✓ WCAG AA accessibility
✓ Hot reload (changes update instantly)
✓ Production ready

## 🚀 Next Steps

1. Run `npm run dev`
2. Visit http://localhost:3000
3. Edit `frontend/src/app/page.tsx`
4. Import and use components
5. Save and see changes instantly!

**You're all set!** 🎉
