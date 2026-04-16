# California Training Institute - Next.js Conversion Package

## 📦 What's Included

This package contains everything you need to run the California Training Institute website on Next.js 14+ with App Router.

## 📁 Package Contents

```
NEXTJS_FILES/
├── README.md                          # This file
├── SETUP_INSTRUCTIONS.md              # Complete step-by-step setup guide
├── NEXTJS_CONVERSION_GUIDE.md         # Conversion overview and key differences
├── COMPLETE_PAGES_CODE.md             # Template code for all pages
├── IMAGE_SETUP_GUIDE.md               # Image configuration guide
├── package.json                       # Dependencies
├── next.config.mjs                    # Next.js configuration
├── tailwind.config.ts                 # Tailwind configuration
└── src/
    ├── app/
    │   ├── globals.css                # Global styles
    │   ├── layout.tsx                 # Root layout
    │   └── page.tsx                   # Home page (starter)
    └── components/
        ├── Navbar.tsx                 # Navigation component
        ├── Footer.tsx                 # Footer component
        └── ImageWithFallback.tsx      # Image component
```

## 🚀 Quick Start (5 Minutes)

### 1. Create Next.js App

```bash
npx create-next-app@latest cti-website
cd cti-website
```

Select: **Yes** to TypeScript, ESLint, Tailwind, src/ directory, App Router

### 2. Install Dependencies

```bash
npm install lucide-react motion
```

### 3. Copy Files

Copy all files from this `NEXTJS_FILES` folder to your new project, replacing existing files.

### 4. Add Images

```bash
mkdir -p public/images
```

Add your images to `public/images/` folder

### 5. Run Development Server

```bash
npm run dev
```

Open **http://localhost:3000**

## 📖 Documentation

### For First-Time Setup
👉 **Start with `SETUP_INSTRUCTIONS.md`** - Complete step-by-step guide

### For Understanding Changes
👉 **Read `NEXTJS_CONVERSION_GUIDE.md`** - Key differences from React Router

### For Page Development
👉 **Check `COMPLETE_PAGES_CODE.md`** - Template code for all pages

### For Image Setup
👉 **See `IMAGE_SETUP_GUIDE.md`** - Configure images properly

## 🎯 Project Structure

```
your-nextjs-app/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout with Navbar/Footer
│   │   ├── page.tsx                # Home page (/)
│   │   ├── globals.css             # Global styles
│   │   ├── about/
│   │   │   └── page.tsx            # /about
│   │   ├── courses/
│   │   │   └── page.tsx            # /courses
│   │   ├── programs/
│   │   │   └── page.tsx            # /programs
│   │   ├── gallery/
│   │   │   └── page.tsx            # /gallery
│   │   └── contact/
│   │       └── page.tsx            # /contact
│   └── components/
│       ├── Navbar.tsx
│       ├── Footer.tsx
│       └── ImageWithFallback.tsx
├── public/
│   └── images/                     # Your image files
├── package.json
├── next.config.mjs
└── tailwind.config.ts
```

## 🔄 Conversion Summary

### React Router → Next.js

| Feature | React Router | Next.js |
|---------|-------------|---------|
| Navigation | `<Link to="/about">` | `<Link href="/about">` |
| Pages | `src/pages/About.tsx` | `src/app/about/page.tsx` |
| Images | Figma assets | `public/images/` |
| Routing | React Router | File-based routing |
| Client State | Default | Add `'use client'` |

## 🎨 Technology Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Animations**: Motion (formerly Framer Motion)
- **Language**: TypeScript
- **Fonts**: Outfit, Plus Jakarta Sans, DM Sans

## 🌟 Features

✅ Fully responsive design  
✅ SEO-optimized metadata  
✅ Smooth animations  
✅ Fast page loads  
✅ Optimized images  
✅ Modular components  
✅ Type-safe with TypeScript  
✅ Production-ready  

## 📱 Pages Included

1. **Home** (`/`) - Hero, features, courses preview, testimonials, CTA
2. **About** (`/about`) - Mission, values, team
3. **Courses** (`/courses`) - All 8 courses with details
4. **Programs** (`/programs`) - Learning programs and schedules
5. **Gallery** (`/gallery`) - Training environment photos
6. **Contact** (`/contact`) - Contact info, form, FAQs

## 🎓 Course Offerings

- Digital Marketing (Basic & Advanced)
- Website Development
- Search Engine Optimization (SEO)
- Social Media Management
- Digital Content Creation
- Digital Skills (8 Levels)
- Cyber Security & IT Support

## 🏢 Business Information

- **Name**: California Training Institute (CTI)
- **Location**: Bole Japan Embassy, Addis Ababa, Ethiopia
- **Phone**: +251 929 737373
- **Email**: info@edu-cti.com
- **Tagline**: Digital Skills For All

## 🚢 Deployment

### Recommended: Vercel

```bash
npm install -g vercel
vercel
```

### Alternatives
- Netlify
- AWS Amplify
- Digital Ocean
- Self-hosted with Docker

## 🐛 Troubleshooting

### Common Issues

**Images not loading**
- Check files are in `public/images/`
- Verify paths use `/images/` prefix

**Animations broken**
- Add `'use client'` to top of file
- Verify motion package installed

**Navigation not working**
- Use `next/link` not `react-router`
- Use `href` attribute not `to`

## 📞 Support

For issues specific to:
- **Next.js**: [Next.js Documentation](https://nextjs.org/docs)
- **Tailwind**: [Tailwind Docs](https://tailwindcss.com/docs)
- **Motion**: [Motion Docs](https://motion.dev/docs)

## 🎉 Getting Started

**Ready to start?**

1. Read `SETUP_INSTRUCTIONS.md`
2. Follow the step-by-step guide
3. Customize your content
4. Deploy to production

## 📄 License

All code provided for California Training Institute website project.

---

**Made with ❤️ using Next.js, Tailwind CSS, and Motion**

---

## Quick Reference Commands

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run start        # Run production server

# Code Quality
npm run lint         # Check for errors

# Deployment
vercel               # Deploy to Vercel
```

---

**Questions? Check the documentation files in this folder!**
