# Alok Panchal — Creative Director Portfolio

Premium personal brand portfolio built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and GSAP.

## Tech Stack
- **Next.js 14** (App Router)
- **React 18** + **TypeScript**
- **Tailwind CSS**
- **Framer Motion** — animations
- **GSAP** — scroll animations
- **Lenis** — smooth scrolling

## Features
- Custom animated cursor with hover states (VIEW / EXPLORE / OPEN / WATCH)
- Magnetic buttons with spring physics
- Glassmorphism + glow effects
- Animated gradient orbs + particle background
- Mouse-follow spotlight
- Horizontal scroll Creative Vault section
- Netflix-style Motion Lab slider
- Animated stats with viewport reveal
- 3D tilt glass cards
- Functional contact form with validation + toast
- Fully responsive (desktop, tablet, mobile)
- SEO metadata
- Smooth scrolling with Lenis

## Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure
```
src/
├── app/
│   ├── layout.tsx        # Root layout, fonts, cursor, smooth scroll
│   ├── page.tsx          # Home page (all sections)
│   └── globals.css       # Global styles & utilities
├── components/
│   ├── cursor/           # Custom animated cursor
│   ├── effects/          # Background effects, noise
│   ├── layout/           # Navbar, Footer
│   ├── providers/        # Smooth scroll provider
│   ├── sections/         # Hero, About, Services, Vault, Motion, Commerce, Testimonials, Contact
│   └── ui/               # MagneticButton, GlassCard, AnimatedText
└── lib/
    └── utils.ts
public/
└── assets/
    ├── images/           # Replace placeholder images here
    ├── videos/           # Drop your reels / shorts here
    └── icons/            # Brand icons
```

## Customization

### Replace Profile Image
Edit `src/components/sections/Hero.tsx` and replace the Unsplash URL with your image path:
```tsx
<img src="/assets/images/profile.jpg" alt="Alok Panchal" />
```

### Replace Project Images
Update arrays in:
- `src/components/sections/CreativeVault.tsx`
- `src/components/sections/MotionLab.tsx`
- `src/components/sections/Commerce.tsx`

### Colors
Edit `tailwind.config.ts`:
```ts
accent: {
  purple: '#9D4EDD',
  blue: '#3A86FF',
  cyan: '#00F5FF',
}
```

## Performance
- 60 FPS animations
- Optimized image loading
- Code splitting via Next.js
- Smooth scroll throttled

---
Crafted with passion & precision.
