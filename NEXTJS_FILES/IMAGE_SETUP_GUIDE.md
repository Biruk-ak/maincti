# Image Setup Guide for Next.js

## 📁 Image File Structure

Place all your images in the `public/images/` directory:

```
public/
└── images/
    ├── hero-illustration.png
    ├── digital-marketing.png
    ├── basic-marketing.png
    ├── seo.png
    ├── student.png
    └── ... (other images)
```

## 🖼️ Replace Figma Asset Imports

The current code uses Figma asset imports like:
```typescript
import imgHeroIllustration from "figma:asset/5a46c4d69160aaa14e8740bc86fa0975873856c7.png"
```

### Replace with Next.js public folder paths:
```typescript
const imgHeroIllustration = "/images/hero-illustration.png"
const imgDigitalMarketing = "/images/digital-marketing.png"
const imgBasicMarketing = "/images/basic-marketing.png"
const imgSEO = "/images/seo.png"
const imgStudent = "/images/student.png"
```

## 🎯 Image File Mapping

Based on the current usage, you'll need these images:

1. **hero-illustration.png** - Main hero section image
2. **digital-marketing.png** - Digital marketing course image  
3. **basic-marketing.png** - Basic marketing course image
4. **seo.png** - SEO course image
5. **student.png** - Student/trainee image

## 🔄 Quick Find & Replace

In all Next.js page files, replace:

```typescript
// OLD (Figma assets)
import imgHeroIllustration from "figma:asset/..."

// NEW (Public folder)
const imgHeroIllustration = "/images/hero-illustration.png"
```

## 💡 Using Next.js Image Component (Optional)

For better performance, you can use Next.js optimized images:

```typescript
import Image from 'next/image'

<Image
  src="/images/hero-illustration.png"
  alt="Hero"
  width={800}
  height={600}
  priority
/>
```

## 📝 External Images (Unsplash)

The code already uses external Unsplash URLs which work out of the box in Next.js. Just ensure they're configured in `next.config.mjs`:

```typescript
images: {
  domains: ['images.unsplash.com'],
}
```
