# 📁 Complete Next.js Folder Structure

## 🎯 Your Final Project Structure

When you complete the setup, your Next.js project should look like this:

```
california-training-institute/
│
├── 📁 public/
│   └── 📁 images/                          # All your image files
│       ├── hero-illustration.png
│       ├── digital-marketing.png
│       ├── basic-marketing.png
│       ├── seo.png
│       └── student.png
│
├── 📁 src/
│   │
│   ├── 📁 app/                             # Next.js App Router
│   │   │
│   │   ├── 📄 layout.tsx                   # Root layout (Navbar + Footer wrapper)
│   │   ├── 📄 page.tsx                     # Home page (/)
│   │   ├── 📄 globals.css                  # Global styles
│   │   │
│   │   ├── 📁 about/
│   │   │   └── 📄 page.tsx                 # About page (/about)
│   │   │
│   │   ├── 📁 courses/
│   │   │   └── 📄 page.tsx                 # Courses page (/courses)
│   │   │
│   │   ├── 📁 programs/
│   │   │   └── 📄 page.tsx                 # Programs page (/programs)
│   │   │
│   │   ├── 📁 gallery/
│   │   │   └── 📄 page.tsx                 # Gallery page (/gallery)
│   │   │
│   │   └── 📁 contact/
│   │       └── 📄 page.tsx                 # Contact page (/contact)
│   │
│   └── 📁 components/                      # Reusable components
│       ├── 📄 Navbar.tsx                   # Navigation bar
│       ├── 📄 Footer.tsx                   # Footer
│       └── 📄 ImageWithFallback.tsx        # Image component
│
├── 📄 package.json                         # Dependencies and scripts
├── 📄 next.config.mjs                      # Next.js configuration
├── 📄 tailwind.config.ts                   # Tailwind CSS config
├── 📄 tsconfig.json                        # TypeScript config (auto-generated)
├── 📄 postcss.config.mjs                   # PostCSS config (auto-generated)
├── 📄 .eslintrc.json                       # ESLint config (auto-generated)
├── 📄 .gitignore                           # Git ignore (auto-generated)
└── 📄 README.md                            # Project documentation
```

## 🗂️ What Goes Where?

### 📁 `public/` Directory
**What**: Static assets accessible directly via URL
**Contains**: 
- Images (`/images/`)
- Fonts (optional)
- Favicons
- robots.txt
- Any other static files

**Access**: `/images/hero.png` → `http://yoursite.com/images/hero.png`

### 📁 `src/app/` Directory
**What**: App Router directory - all your pages and layouts
**Contains**:
- `layout.tsx` - Root layout (wraps all pages)
- `page.tsx` - Home page
- Page folders (`about/`, `courses/`, etc.)
- `globals.css` - Global styles

### 📁 `src/components/` Directory
**What**: Reusable React components
**Contains**:
- `Navbar.tsx` - Used in layout
- `Footer.tsx` - Used in layout
- `ImageWithFallback.tsx` - Image helper
- Any custom components you create

### 📄 Configuration Files (Root)
- `package.json` - Dependencies
- `next.config.mjs` - Next.js settings
- `tailwind.config.ts` - Tailwind settings
- `tsconfig.json` - TypeScript settings

## 🛣️ Routing Explained

Next.js uses **file-based routing**:

| File Path | URL Route | Page |
|-----------|-----------|------|
| `app/page.tsx` | `/` | Home |
| `app/about/page.tsx` | `/about` | About |
| `app/courses/page.tsx` | `/courses` | Courses |
| `app/programs/page.tsx` | `/programs` | Programs |
| `app/gallery/page.tsx` | `/gallery` | Gallery |
| `app/contact/page.tsx` | `/contact` | Contact |

## 📝 File Naming Rules

### ✅ Correct
```
app/page.tsx              # Home page
app/about/page.tsx        # About page
app/courses/page.tsx      # Courses page
components/Navbar.tsx     # Component
```

### ❌ Incorrect
```
app/Home.tsx              # ❌ Don't name files "Home"
app/about.tsx             # ❌ Must be in folder
pages/About.tsx           # ❌ Wrong directory (App Router, not Pages Router)
components/navbar.tsx     # ❌ Use PascalCase for components
```

## 🎨 Import Paths

Next.js provides `@/` alias for clean imports:

```typescript
// ✅ Good - Using @ alias
import { Navbar } from '@/components/Navbar'
import { ImageWithFallback } from '@/components/ImageWithFallback'

// ❌ Avoid - Relative paths
import { Navbar } from '../../components/Navbar'
import { ImageWithFallback } from '../../components/ImageWithFallback'
```

## 📂 Comparison: React Router vs Next.js

### React Router Structure
```
src/
├── pages/
│   ├── Home.tsx
│   ├── About.tsx
│   └── Contact.tsx
├── components/
│   └── Navbar.tsx
└── routes.tsx
```

### Next.js App Router Structure
```
src/
├── app/
│   ├── page.tsx              # Home
│   ├── about/page.tsx        # About
│   └── contact/page.tsx      # Contact
└── components/
    └── Navbar.tsx
```

## 🗃️ Where Files Come From

### From This Package (NEXTJS_FILES/)
Copy these to your new Next.js project:

```
NEXTJS_FILES/
├── package.json              → project root
├── next.config.mjs           → project root  
├── tailwind.config.ts        → project root
├── src/app/globals.css       → src/app/
├── src/app/layout.tsx        → src/app/
├── src/app/page.tsx          → src/app/
└── src/components/           → src/components/
    ├── Navbar.tsx
    ├── Footer.tsx
    └── ImageWithFallback.tsx
```

### From React Source (Current Project)
Reference these while converting:

```
/src/app/pages/
├── Home.tsx                  → Convert to src/app/page.tsx
├── About.tsx                 → Convert to src/app/about/page.tsx
├── Zones.tsx                 → Convert to src/app/courses/page.tsx
├── Programs.tsx              → Convert to src/app/programs/page.tsx
├── Gallery.tsx               → Convert to src/app/gallery/page.tsx
└── Contact.tsx               → Convert to src/app/contact/page.tsx
```

### Auto-Generated (Don't touch)
These are created automatically by Next.js:

```
.next/                        # Build output
node_modules/                 # Dependencies
tsconfig.json                 # TypeScript config
.eslintrc.json                # ESLint config
postcss.config.mjs            # PostCSS config
.gitignore                    # Git ignore
```

## 🎯 Step-by-Step Setup

### 1. Create Project
```bash
npx create-next-app@latest cti-website
cd cti-website
```

You now have:
```
cti-website/
├── src/app/
│   ├── layout.tsx       # Default layout
│   ├── page.tsx         # Default home page
│   └── globals.css      # Default styles
└── public/
```

### 2. Install Dependencies
```bash
npm install lucide-react motion
```

### 3. Replace Files
Copy from `NEXTJS_FILES/` to replace:
- `src/app/layout.tsx`
- `src/app/globals.css`
- `package.json`
- `next.config.mjs`
- `tailwind.config.ts`

### 4. Add Components
Copy entire `src/components/` folder from package

### 5. Add Pages
Create folders and copy page files:
```bash
mkdir -p src/app/{about,courses,programs,gallery,contact}
```

Then add `page.tsx` to each folder

### 6. Add Images
```bash
mkdir -p public/images
```

Copy your images here

## ✅ Verification Checklist

After setup, verify this structure exists:

- [ ] `public/images/` folder with your images
- [ ] `src/app/layout.tsx` (root layout)
- [ ] `src/app/page.tsx` (home page)
- [ ] `src/app/globals.css` (styles)
- [ ] `src/app/about/page.tsx`
- [ ] `src/app/courses/page.tsx`
- [ ] `src/app/programs/page.tsx`
- [ ] `src/app/gallery/page.tsx`
- [ ] `src/app/contact/page.tsx`
- [ ] `src/components/Navbar.tsx`
- [ ] `src/components/Footer.tsx`
- [ ] `src/components/ImageWithFallback.tsx`
- [ ] `package.json` (with lucide-react and motion)
- [ ] `next.config.mjs`
- [ ] `tailwind.config.ts`

## 🚀 Ready to Build!

With this structure in place:

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run start     # Run production server
```

---

**Pro Tip**: Keep this structure diagram handy while setting up your project. It's your roadmap to success! 🗺️
