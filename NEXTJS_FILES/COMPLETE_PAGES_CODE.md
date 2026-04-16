# Complete Next.js Pages Code

## 📄 Directory Structure

```
src/app/
├── page.tsx                 # Home page (/)
├── about/
│   └── page.tsx            # About page (/about)
├── courses/
│   └── page.tsx            # Courses page (/courses)  
├── programs/
│   └── page.tsx            # Programs page (/programs)
├── gallery/
│   └── page.tsx            # Gallery page (/gallery)
└── contact/
    └── page.tsx            # Contact page (/contact)
```

## 🎯 Key Changes from React Router to Next.js

### 1. File Naming
- React Router: `Home.tsx`, `About.tsx`
- Next.js: `page.tsx` (in respective folders)

### 2. Navigation
- `<Link to="/about">` → `<Link href="/about">`
- `import { Link } from 'react-router'` → `import Link from 'next/link'`

### 3. Client Components
Add `'use client'` at the top of files using:
- `motion` from motion/react
- `useState`, `useEffect`
- Event handlers

### 4. Image Imports
Replace Figma assets:
```typescript
// OLD
import img from "figma:asset/..."

// NEW
const img = "/images/filename.png"
```

## 📋 Complete Page Template

### src/app/about/page.tsx

```typescript
'use client'

import { motion } from 'motion/react'

const imgStudent = "/images/student.png"

export default function About() {
  return (
    <div className="pt-24 overflow-x-hidden">
      {/* Copy content from React About.tsx */}
      {/* Replace all <Link to="..."> with <Link href="..."> */}
      {/* Replace React Router Link import with next/link */}
    </div>
  )
}
```

### src/app/courses/page.tsx

```typescript
'use client'

import React from 'react'
import { motion } from 'motion/react'
import { Code, Target, Search, Share2, Shield, Palette, Layers, TrendingUp } from 'lucide-react'

const imgDigitalMarketing = "/images/digital-marketing.png"
const imgBasicMarketing = "/images/basic-marketing.png"
const imgSEO = "/images/seo.png"

export default function Courses() {
  return (
    <div className="pt-24 overflow-x-hidden">
      {/* Copy content from React Zones.tsx */}
      {/* Note: Route renamed from /zones to /courses */}
    </div>
  )
}
```

### src/app/programs/page.tsx

```typescript
'use client'

import { motion } from 'motion/react'

export default function Programs() {
  return (
    <div className="pt-24 overflow-x-hidden">
      {/* Copy content from React Programs.tsx */}
    </div>
  )
}
```

### src/app/gallery/page.tsx

```typescript
'use client'

import { motion } from 'motion/react'

const imgBasicMarketing = "/images/basic-marketing.png"
const imgDigitalMarketing = "/images/digital-marketing.png"
const imgSEO = "/images/seo.png"
const imgStudent = "/images/student.png"

export default function Gallery() {
  const images = [
    { src: imgBasicMarketing, title: "Digital Marketing Class", category: "Training" },
    { src: imgDigitalMarketing, title: "Web Development Workshop", category: "Development" },
    // ... rest of images
  ]

  return (
    <div className="pt-24 overflow-x-hidden">
      {/* Copy content from React Gallery.tsx */}
    </div>
  )
}
```

### src/app/contact/page.tsx

```typescript
'use client'

import { motion } from 'motion/react'
import { MapPin, Mail, Phone, Calendar, Clock } from 'lucide-react'

export default function Contact() {
  return (
    <div className="pt-24 overflow-x-hidden">
      {/* Copy content from React Contact.tsx */}
    </div>
  )
}
```

## 🔄 Conversion Checklist

For each page file:

1. ✅ Create folder with `page.tsx`
2. ✅ Add `'use client'` directive (for motion/animations)
3. ✅ Change `export function PageName()` to `export default function PageName()`
4. ✅ Replace `import { Link } from 'react-router'` with `import Link from 'next/link'`
5. ✅ Replace all `<Link to="...">` with `<Link href="...">`
6. ✅ Replace Figma asset imports with public folder paths
7. ✅ Update ImageWithFallback import: `@/components/ImageWithFallback`

## 📦 Full Source Files

All complete React source files are available in the current `/src/app/pages/` directory.
Simply copy the content, make the conversions listed above, and place in the appropriate Next.js page.tsx file.

## 🚀 Quick Reference

### Import Changes
```typescript
// React Router
import { Link } from 'react-router'
import { ImageWithFallback } from '../components/figma/ImageWithFallback'

// Next.js
import Link from 'next/link'
import { ImageWithFallback } from '@/components/ImageWithFallback'
```

### Link Changes
```typescript
// React Router
<Link to="/about">About</Link>

// Next.js
<Link href="/about">About</Link>
```

### Export Changes
```typescript
// React Router
export function Home() { ... }

// Next.js  
export default function Home() { ... }
```
