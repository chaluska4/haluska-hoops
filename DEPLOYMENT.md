# Deployment Guide - Haluska Hoops Website

## Quick Deployment to Vercel (5 minutes)

### Step 1: Prepare Your Repository

1. Create a GitHub account if you don't have one
2. Create a new repository called `haluska-hoops`
3. Push your code to GitHub:

```bash
cd ~/haluska-hoops
git init
git add .
git commit -m "Initial commit - Haluska Hoops website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/haluska-hoops.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with your GitHub account
3. Click "New Project"
4. Import your `haluska-hoops` repository
5. Vercel will auto-detect Next.js settings
6. Click "Deploy"
7. Wait 2-3 minutes for deployment
8. Your site is live at `your-project.vercel.app`

### Step 3: Connect Custom Domain

1. Purchase `haluskahoops.com` from:
   - Namecheap
   - GoDaddy
   - Google Domains
   - Cloudflare

2. In Vercel dashboard:
   - Go to your project
   - Click "Settings" → "Domains"
   - Add `haluskahoops.com`
   - Follow DNS instructions from Vercel

3. Add these DNS records at your domain provider:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

4. Wait 24-48 hours for DNS propagation
5. Your site will be live at `haluskahoops.com`

## Before Going Live - Checklist

### Required Updates

- [ ] Add real coach photo to Hero and About sections
- [ ] Replace placeholder phone: `(123) 456-7890`
- [ ] Replace placeholder email: `colin@haluskahoops.com`
- [ ] Verify Instagram handle: `@haluskahoops`
- [ ] Add Facebook page URL
- [ ] Update Google Maps location for 22 Fitness
- [ ] Add real training session photos/videos
- [ ] Connect real Instagram feed
- [ ] Test contact form functionality
- [ ] Add Google Analytics (optional)

### Content Review

- [ ] Proofread all text for errors
- [ ] Verify all pricing is accurate
- [ ] Confirm schedule times
- [ ] Review testimonials (get permission from clients)
- [ ] Check all links work
- [ ] Test on mobile devices
- [ ] Test on different browsers

### SEO Setup

- [ ] Submit site to Google Search Console
- [ ] Create and submit sitemap
- [ ] Add Google Business Profile
- [ ] Get listed on local directories
- [ ] Add schema markup (optional)

## Adding Images

### Hero Section Background

1. Get a high-quality basketball training photo/video
2. Save as `public/hero-bg.jpg` (or `.mp4` for video)
3. Update `components/Hero.tsx`:

```tsx
// For image:
<div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center"></div>

// For video:
<video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
  <source src="/hero-bg.mp4" type="video/mp4" />
</video>
```

### Coach Photo

1. Get a professional headshot
2. Save as `public/coach-photo.jpg`
3. Update `components/About.tsx`:

```tsx
<Image
  src="/coach-photo.jpg"
  alt="Colin Haluska"
  fill
  className="object-cover"
/>
```

### Instagram Feed

Option 1: Use Instagram's official embed
Option 2: Use a service like SnapWidget or Embedsocial
Option 3: Manually update with recent posts

## Contact Form Setup

### Option 1: Google Forms (Easiest)

1. Create form at [forms.google.com](https://forms.google.com)
2. Get embed link
3. Add to `components/Contact.tsx`

### Option 2: Formspree (Recommended)

1. Sign up at [formspree.io](https://formspree.io)
2. Create a form
3. Update form action in `components/Contact.tsx`:

```tsx
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Option 3: Custom Backend

Set up your own backend with:
- Next.js API routes
- Sendgrid or Mailgun for email
- Database for storing submissions

## Analytics Setup

### Google Analytics

1. Create account at [analytics.google.com](https://analytics.google.com)
2. Get tracking ID
3. Add to `app/layout.tsx`:

```tsx
import Script from 'next/script'

// In the layout:
<Script src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID" />
<Script id="google-analytics">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
  `}
</Script>
```

## Performance Optimization

### Image Optimization

```bash
# Install sharp for automatic image optimization
npm install sharp
```

Next.js will automatically optimize images when you use the `Image` component.

### Font Optimization

Fonts are already optimized using Next.js font loading.

## Ongoing Maintenance

### Weekly Tasks
- Update Instagram feed
- Check contact form submissions
- Respond to inquiries within 24 hours

### Monthly Tasks
- Review and update schedule
- Add new testimonials
- Check site speed and performance
- Review analytics

### Quarterly Tasks
- Update pricing if needed
- Refresh photos and content
- Review SEO performance
- Add new features/sections

## Troubleshooting

### Build Errors

```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Deployment Issues

1. Check Vercel deployment logs
2. Verify all environment variables
3. Ensure Node.js version is 18+

### Mobile Issues

1. Test on real devices
2. Use Chrome DevTools mobile emulator
3. Check responsive breakpoints

## Support Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)

## Emergency Contact

If you need urgent help with the website:
- Check documentation first
- Google the specific error
- Ask on Stack Overflow
- Contact original developer

---

**Remember**: Test everything thoroughly before launching to the public!
