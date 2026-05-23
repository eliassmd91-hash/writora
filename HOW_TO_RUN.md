# 🚀 How to Run Writora with Components

## Quick Start (3 Commands)

```bash
# 1. Navigate to frontend
cd /Users/eliazsmd/writora/frontend

# 2. Start development server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

## Available Commands

| Command | What it does |
|---------|-------------|
| `npm run dev` | Start dev server (auto-reload on changes) |
| `npm run build` | Build for production |
| `npm start` | Run production build |
| `npm run lint` | Check code with ESLint |

## Development Workflow

### 1️⃣ Start Server
```bash
cd /Users/eliazsmd/writora/frontend
npm run dev
```

You'll see:
```
✓ Compiled successfully
▲ Ready in X.Xs
- Local: http://localhost:3000
```

### 2️⃣ Open Browser
- Go to: **http://localhost:3000**

### 3️⃣ Use Components
Edit files in `frontend/src/app/` and components auto-reload.

### 4️⃣ Stop Server
Press: **Ctrl + C** (or **Cmd + C** on Mac)

## Create Showcase Page

### Option 1: Replace home page
Edit `frontend/src/app/page.tsx`:

```tsx
'use client';
import { ComponentShowcase } from '@/components/examples/ComponentShowcase';
export default ComponentShowcase;
```

Then visit: http://localhost:3000

### Option 2: Create new route
Create file: `frontend/src/app/showcase/page.tsx`

```tsx
'use client';
import { ComponentShowcase } from '@/components/examples/ComponentShowcase';
export default ComponentShowcase;
```

Then visit: http://localhost:3000/showcase

## Use Components in Your Pages

```tsx
'use client';  // Important!

import { Button, Card, Input, SectionTitle } from '@/components';

export default function MyPage() {
  return (
    <div className="p-8 min-h-screen bg-gradient-to-br from-slate-950 to-slate-900">
      <SectionTitle 
        title="Welcome" 
        subtitle="Build with components"
        accent
      />
      
      <Card hover className="mt-8">
        <Button variant="primary" fullWidth>
          Click Me
        </Button>
      </Card>
    </div>
  );
}
```

## File Locations

- **Components:** `frontend/src/components/`
- **Your Pages:** `frontend/src/app/`
- **Config:** `frontend/package.json`, `tsconfig.json`
- **Docs:** `frontend/README_COMPONENTS.md`

## Hot Reload

After starting `npm run dev`:
- Save any file → Browser auto-refreshes
- No need to restart server
- Changes appear instantly

## Troubleshooting

### Port 3000 already in use?
```bash
npm run dev -- -p 3001
```
(Runs on port 3001 instead)

### Module not found?
```bash
npm install
npm run dev
```

### TypeScript errors?
```bash
npm run lint
```

## Production

### Build
```bash
npm run build
```

### Run Production Build
```bash
npm start
```

## Next Steps

1. ✅ Run `npm run dev`
2. ✅ Open http://localhost:3000
3. ✅ Import components: `import { Button } from '@/components'`
4. ✅ Start building!

## Documentation

- **Quick Start:** `frontend/README_COMPONENTS.md`
- **Quick Reference:** `frontend/COMPONENT_QUICK_REF.md`
- **Full API:** `frontend/src/components/COMPONENTS.md`
- **Examples:** View `ComponentShowcase.tsx`

---

**You're ready to go!** 🎉
