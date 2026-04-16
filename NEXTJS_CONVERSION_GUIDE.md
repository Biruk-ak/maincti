# Next.js Conversion Guide - California Training Institute

This guide will help you convert the current React + Vite application to Next.js 14+ with App Router.

## 📋 Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm package manager

## 🚀 Quick Start

### Step 1: Create a New Next.js Project

```bash
npx create-next-app@latest cti-website
```

When prompted, select:
- ✅ TypeScript: Yes
- ✅ ESLint: Yes
- ✅ Tailwind CSS: Yes
- ✅ `src/` directory: Yes
- ✅ App Router: Yes
- ❌ Customize default import alias: No

### Step 2: Install Dependencies

```bash
cd cti-website
npm install lucide-react motion
```

### Step 3: Project Structure

```
cti-website/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── courses/
│   │   │   └── page.tsx
│   │   ├── programs/
│   │   │   └── page.tsx
│   │   ├── gallery/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   └── globals.css
│   └── components/
│       ├── Navbar.tsx
│       ├── Footer.tsx
│       └── ui/
│           └── ImageWithFallback.tsx
├── public/
│   └── images/
├── tailwind.config.ts
├── next.config.js
└── package.json
```

## 🎨 Key Differences from React Router

### Navigation
- **React Router**: `<Link to="/about">`
- **Next.js**: `<Link href="/about">`

### Images
- **React Router**: `<img src={image} />`
- **Next.js**: `<Image src={image} />` (optimized) or regular `<img>`

### Client Components
- Add `"use client"` directive at top of files using:
  - `useState`, `useEffect`
  - Event handlers (`onClick`, `onChange`)
  - Browser APIs
  - Animation libraries (motion/react)

### Server Components
- By default, all components are Server Components
- Use for static content, data fetching
- No `"use client"` needed

## 📝 Configuration Files

All configuration files are provided in the conversion package below.

## 🎯 Next Steps

1. Copy all files from the conversion package to your Next.js project
2. Replace the Figma asset imports with your own images in `public/images/`
3. Update contact information and content as needed
4. Run `npm run dev` to start development server
5. Visit `http://localhost:3000`

## 🚢 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Build for Production
```bash
npm run build
npm run start
```

## 📦 What's Included

- ✅ Complete Next.js 14+ App Router setup
- ✅ All pages converted from React Router
- ✅ Tailwind CSS v4 configuration
- ✅ Lucide icons integration
- ✅ Motion/React animations
- ✅ Responsive design
- ✅ SEO-friendly metadata
- ✅ Modular component structure

---

**Note**: The image imports using `figma:asset` will need to be replaced with actual image files in your `public/images/` folder.
