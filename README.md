# Haluska Hoops

A premium, production-ready website for Haluska Hoops - Elite Basketball & Sports Performance Training in Central New Jersey.

## Overview

This website showcases professional basketball training, strength training, and sports performance coaching services. Built with modern web technologies to deliver a cinematic, fast, and engaging user experience.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Bebas Neue (headings), Inter (body)

## Design Philosophy

- Cinematic and minimal
- Premium and professional
- Athletic and modern
- Inspired by Nike Basketball, Jordan Brand, Apple
- Mobile-first responsive design

## Brand Colors

- **Primary**: Deep Burgundy (#6B0F18)
- **Accent**: Black, White, Dark Gray
- **Backgrounds**: Subtle light gray

## Features

- ✅ Sticky navigation with scroll effects
- ✅ Full-screen cinematic hero section
- ✅ Trust badges and partnership display
- ✅ About section with coach biography
- ✅ Interactive training services cards
- ✅ Modern pricing cards with packages
- ✅ Weekly schedule display
- ✅ Benefits and differentiators section
- ✅ Testimonials from athletes and parents
- ✅ Instagram feed integration
- ✅ FAQ accordion
- ✅ Contact form and information
- ✅ Comprehensive footer
- ✅ Smooth animations throughout
- ✅ SEO optimized
- ✅ Fully responsive (mobile-first)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
haluska-hoops/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx             # Main homepage
│   └── globals.css          # Global styles
├── components/
│   ├── Navigation.tsx       # Sticky navigation bar
│   ├── Hero.tsx             # Full-screen hero section
│   ├── Trust.tsx            # Partnership and trust badges
│   ├── About.tsx            # Coach biography
│   ├── Training.tsx         # Training services
│   ├── Pricing.tsx          # Pricing packages
│   ├── Schedule.tsx         # Weekly availability
│   ├── WhyHaluska.tsx       # Benefits section
│   ├── Testimonials.tsx     # Reviews
│   ├── Instagram.tsx        # Social media feed
│   ├── FAQ.tsx              # Questions accordion
│   ├── Contact.tsx          # Contact form
│   └── Footer.tsx           # Site footer
├── public/                  # Static assets (add images here)
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

## Customization

### Adding Images

1. Add your images to the `/public` folder
2. Update component references:
   - Hero background: `Hero.tsx`
   - Coach photo: `About.tsx`
   - Instagram posts: `Instagram.tsx`

### Updating Content

All content is directly in the component files for easy customization:

- **Navigation links**: `components/Navigation.tsx`
- **Training services**: `components/Training.tsx`
- **Pricing packages**: `components/Pricing.tsx`
- **Schedule times**: `components/Schedule.tsx`
- **Testimonials**: `components/Testimonials.tsx`
- **FAQs**: `components/FAQ.tsx`
- **Contact info**: `components/Contact.tsx` and `components/Footer.tsx`

### Contact Information

Update these placeholders throughout the site:

- Phone: `(123) 456-7890` → Your actual number
- Email: `colin@haluskahoops.com` → Your actual email
- Instagram: `@haluskahoops` → Your handle
- Facebook: Update link in `components/Footer.tsx`

### Google Forms Integration

To add a Google Form to the contact section:

1. Create your form at [Google Forms](https://forms.google.com)
2. Get the embed code
3. Add it to `components/Contact.tsx`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository to [Vercel](https://vercel.com)
3. Vercel will auto-detect Next.js and deploy
4. Connect your custom domain (`haluskahoops.com`)

### Other Platforms

This Next.js app can be deployed to:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform
- Any Node.js hosting

## SEO Optimization

The site includes:
- Semantic HTML
- Meta tags and Open Graph
- Optimized images (when added)
- Fast loading times
- Mobile-responsive
- Accessible navigation

## Performance

- Utilizes Next.js App Router for optimal performance
- Lazy loading of images and components
- Minimal JavaScript bundle
- Optimized fonts with Google Fonts
- CSS-in-JS with Tailwind for small bundle sizes

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

© 2026 Haluska Hoops. All rights reserved.

## Support

For questions or support, contact:
- Email: colin@haluskahoops.com
- Phone: (123) 456-7890
- Instagram: @haluskahoops

---

**Built with ❤️ for Haluska Hoops**
