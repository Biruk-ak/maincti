# Complete Next.js Setup Instructions

## 🎯 Overview

This guide provides step-by-step instructions to convert the California Training Institute website from React + Vite to Next.js App Router.

## 📦 What You'll Get

- ✅ Next.js 14+ with App Router
- ✅ Tailwind CSS v4
- ✅ Motion/React animations
- ✅ Lucide icons
- ✅ Fully responsive design
- ✅ SEO-optimized
- ✅ Production-ready

## 🚀 Step 1: Create Next.js Project

```bash
npx create-next-app@latest california-training-institute
```

### Configuration Prompts:
- TypeScript: **Yes**
- ESLint: **Yes**  
- Tailwind CSS: **Yes**
- `src/` directory: **Yes**
- App Router: **Yes**
- Customize import alias: **No** (use default @/*)

```bash
cd california-training-institute
```

## 📥 Step 2: Install Dependencies

```bash
npm install lucide-react motion
```

## 📁 Step 3: Copy Configuration Files

Copy these files from `NEXTJS_FILES/` to your project root:

1. **package.json** - Dependencies and scripts
2. **next.config.mjs** - Next.js configuration
3. **tailwind.config.ts** - Tailwind configuration
4. **src/app/globals.css** - Global styles

## 🎨 Step 4: Copy Components

Copy these from `NEXTJS_FILES/src/components/`:

```
src/components/
├── Navbar.tsx
├── Footer.tsx
└── ImageWithFallback.tsx
```

## 📄 Step 5: Copy Layout

Copy `NEXTJS_FILES/src/app/layout.tsx` to `src/app/layout.tsx`

This is your root layout that wraps all pages.

## 🏗️ Step 6: Create Pages

### Method A: Use Template (Recommended for Quick Start)

1. Copy `NEXTJS_FILES/src/app/page.tsx` to `src/app/page.tsx`
2. Create remaining page folders and files:

```bash
mkdir -p src/app/{about,courses,programs,gallery,contact}
```

### Method B: Full Conversion from React

For each page, follow the conversion guide in `COMPLETE_PAGES_CODE.md`:

#### Example: Converting About Page

```typescript
// 1. Create src/app/about/page.tsx

'use client'

import { motion } from 'motion/react'
import Link from 'next/link'

const imgStudent = "/images/student.png"

export default function About() {
  // Copy content from React About.tsx
  // Replace all <Link to="..."> with <Link href="...">
  return (
    <div className="pt-24 overflow-x-hidden">
      {/* Page content */}
    </div>
  )
}
```

Repeat for all pages:
- `src/app/page.tsx` (Home)
- `src/app/about/page.tsx`
- `src/app/courses/page.tsx`
- `src/app/programs/page.tsx`
- `src/app/gallery/page.tsx`
- `src/app/contact/page.tsx`

## 🖼️ Step 7: Setup Images

### Create Images Directory

```bash
mkdir -p public/images
```

### Add Your Images

Place your images in `public/images/`:

```
public/images/
├── hero-illustration.png
├── digital-marketing.png
├── basic-marketing.png
├── seo.png
└── student.png
```

### Update Image References

In all page files, images are already configured as:

```typescript
const imgHeroIllustration = "/images/hero-illustration.png"
```

See `IMAGE_SETUP_GUIDE.md` for details.

## 🧪 Step 8: Test Development Server

```bash
npm run dev
```

Visit **http://localhost:3000**

### Expected Pages:
- `/` - Home
- `/about` - About
- `/courses` - Courses
- `/programs` - Programs
- `/gallery` - Gallery
- `/contact` - Contact

## ✅ Step 9: Verify Everything Works

Check:
- ✅ All pages load correctly
- ✅ Navigation works (links between pages)
- ✅ Images display properly
- ✅ Animations work smoothly
- ✅ Mobile responsive design
- ✅ No console errors

## 🏗️ Step 10: Build for Production

```bash
npm run build
```

This will:
- Optimize all code
- Compress images
- Generate static pages
- Create production build

### Test Production Build

```bash
npm run start
```

## 🚢 Step 11: Deploy

### Option A: Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Follow prompts to deploy.

### Option B: Other Platforms

- **Netlify**: Connect GitHub repo
- **AWS Amplify**: Use AWS console
- **Self-hosted**: Use `npm run build` + `npm start`

## 📚 Additional Resources

- `NEXTJS_CONVERSION_GUIDE.md` - Detailed conversion overview
- `COMPLETE_PAGES_CODE.md` - Page-by-page conversion templates
- `IMAGE_SETUP_GUIDE.md` - Image configuration guide

## 🐛 Troubleshooting

### Images Not Showing

- Check images are in `public/images/`
- Verify paths start with `/images/`
- Check file names match exactly (case-sensitive)

### Motion Animations Not Working

- Ensure `'use client'` is at top of file
- Verify `motion` package is installed

### Navigation Not Working

- Ensure using `next/link` not `react-router`
- Check `href` attribute, not `to`

### Build Errors

- Run `npm run lint` to check for errors
- Verify all imports use `@/` alias correctly
- Check for missing `'use client'` directives

## ✨ Production Checklist

Before deploying:

- [ ] All pages work correctly
- [ ] Images load properly
- [ ] Mobile responsive
- [ ] SEO metadata configured
- [ ] Contact information updated
- [ ] Social links added
- [ ] Analytics integrated (optional)
- [ ] Performance tested
- [ ] Accessibility checked

## 🎊 You're Done!

Your California Training Institute website is now running on Next.js!

### What's Next?

- Customize content and images
- Add more courses/programs
- Integrate contact forms
- Add analytics
- Set up CMS (optional)
- Optimize SEO further

---

**Need Help?**

Refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Motion Documentation](https://motion.dev/docs)
