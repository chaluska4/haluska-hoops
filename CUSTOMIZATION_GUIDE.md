# Quick Customization Guide

This guide shows you exactly where to update content to personalize your website.

## 1. Contact Information (Update These First!)

### Phone Number
Replace `(123) 456-7890` in these files:
- `components/Contact.tsx` (3 places)
- `components/Footer.tsx` (1 place)

### Email Address
Replace `colin@haluskahoops.com` in these files:
- `components/Contact.tsx` (1 place)
- `components/Footer.tsx` (1 place)
- `README.md` (2 places)

### Social Media
Update Instagram and Facebook URLs in:
- `components/Navigation.tsx`
- `components/Instagram.tsx`
- `components/Contact.tsx`
- `components/Footer.tsx`

Search for: `https://instagram.com/haluskahoops` and `https://facebook.com/haluskahoops`

## 2. Images to Add

### Priority Images
1. **Hero Background** (`components/Hero.tsx`, line ~15)
   - High-quality basketball training photo or video
   - Recommended size: 1920x1080px or larger
   - Save as: `public/hero-bg.jpg`

2. **Coach Photo** (`components/About.tsx`, line ~22)
   - Professional headshot or action shot
   - Recommended size: 800x1000px
   - Save as: `public/coach-photo.jpg`

3. **Instagram Posts** (`components/Instagram.tsx`)
   - Add 6 recent training videos/photos
   - Save as: `public/instagram-1.jpg` through `public/instagram-6.jpg`

### How to Add Images

Replace this placeholder code:

```tsx
// BEFORE (placeholder)
<div className="w-full h-full bg-gray-800 flex items-center justify-center text-white/20 text-lg">
  Coach Photo Here
</div>

// AFTER (with your image)
<Image
  src="/coach-photo.jpg"
  alt="Colin Haluska"
  fill
  className="object-cover"
/>
```

Don't forget to add the Image import at the top of the file:
```tsx
import Image from 'next/image';
```

## 3. Content Updates

### Training Services (`components/Training.tsx`)
- Line 7-55: Update service descriptions to match your offerings
- Add/remove services as needed
- Modify features lists

### Pricing (`components/Pricing.tsx`)
- Line 7-63: Update all prices and package details
- Adjust package features
- Change package names if needed

### Schedule (`components/Schedule.tsx`)
- Line 7-15: Update weekly availability
- Modify days and times to match your actual schedule
- Add/remove time slots

### Testimonials (`components/Testimonials.tsx`)
- Line 7-49: Add real testimonials from clients
- Get permission before using real names
- Update roles (Parent, Athlete, etc.)

### FAQs (`components/FAQ.tsx`)
- Line 11-49: Modify questions and answers
- Add new questions based on what clients ask
- Remove irrelevant questions

### About Section (`components/About.tsx`)
- Lines 40-49: Update your biography
- Personalize your coaching philosophy
- Highlight your unique qualifications

## 4. Brand Colors (If Needed)

Current brand color is Burgundy #6B0F18. To change:

**File**: `tailwind.config.ts`

```tsx
colors: {
  burgundy: {
    DEFAULT: '#6B0F18',  // Change this
    dark: '#4A0A10',     // Darker shade
    light: '#8B1320',    // Lighter shade
  },
},
```

## 5. Navigation Links

**File**: `components/Navigation.tsx` (Line 19-26)

```tsx
const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Training', href: '#training' },
  // Add or modify links here
];
```

## 6. Footer Content

**File**: `components/Footer.tsx`
- Update location details (22 Fitness, Matawan, NJ)
- Add additional service items
- Modify quick links

## 7. SEO & Metadata

**File**: `app/layout.tsx` (Lines 11-21)

```tsx
export const metadata: Metadata = {
  title: "Your Custom Title",
  description: "Your custom description",
  keywords: ["your", "keywords"],
  // ... update all fields
};
```

## 8. Hero Section Text

**File**: `components/Hero.tsx` (Lines 22-60)

Update:
- Main headline (currently "HALUSKA HOOPS")
- Tagline words ("Basketball. Strength. Speed. Built Different.")
- Subheading description
- Button text

## 9. Location Information

Update "Matawan, New Jersey" and "22 Fitness" throughout:
- `components/Trust.tsx`
- `components/Schedule.tsx`
- `components/Contact.tsx`
- `components/Footer.tsx`
- `app/layout.tsx`

Search for: "Matawan" and "22 Fitness"

## 10. Domain Name

When deploying:
1. Update the domain in Vercel settings
2. Configure DNS records
3. Update any hardcoded URLs (search for "haluskahoops.com")

## Common Tasks

### Add a New Section
1. Create file in `components/` folder
2. Import in `app/page.tsx`
3. Add to the page component

### Change Font
**File**: `app/globals.css`
- Update Google Fonts import URL
- Change `--font-bebas` and `--font-inter` variables

### Modify Animations
All animations use Framer Motion. Look for:
- `initial={...}`
- `animate={...}`
- `whileInView={...}`
- `transition={...}`

### Add Google Analytics
**File**: `app/layout.tsx`
Add tracking script in the `<head>` section

## Testing Checklist

After customization:
- [ ] All links work
- [ ] All images load
- [ ] Contact form submits
- [ ] Phone numbers are clickable
- [ ] Email links work
- [ ] Social media links open correct profiles
- [ ] Site works on mobile
- [ ] Site works on desktop
- [ ] All text is proofread
- [ ] No placeholder content remains

## Need Help?

1. Check the main `README.md`
2. Refer to `DEPLOYMENT.md` for launch steps
3. Visit Next.js documentation: https://nextjs.org/docs
4. Search Stack Overflow for specific errors

---

**Pro Tip**: Make one change at a time and test it before moving to the next change!
