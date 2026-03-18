# InterviewCafe Placement Training - Technical Specification

## 1. Tech Stack Overview

| Category | Technology |
|----------|------------|
| Framework | React 18 + TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS 3.4 |
| UI Components | shadcn/ui |
| Animation | Framer Motion |
| Icons | Lucide React |
| Forms | React Hook Form (optional) |

## 2. Tailwind Configuration

### Color Extensions
```javascript
colors: {
  purple: {
    50: '#faf5ff',
    100: '#f3e8ff',
    200: '#e9d5ff',
    300: '#d8b4fe',
    400: '#c084fc',
    500: '#a855f7',
    600: '#7c3aed',
    700: '#6d28d9',
    800: '#5b21b6',
    900: '#4c1d95',
  },
  slate: {
    850: '#1e293b',
    900: '#0f172a',
  }
}
```

### Font Configuration
```javascript
fontFamily: {
  sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
}
```

## 3. Component Inventory

### Shadcn/UI Components (Pre-installed)
- Button
- Card
- Input
- Textarea
- Accordion
- Badge
- Sheet (for mobile menu)
- Separator

### Custom Components

#### Layout Components
| Component | Props | Description |
|-----------|-------|-------------|
| `Navbar` | - | Fixed navigation with scroll effect |
| `Footer` | - | Multi-column footer |
| `Container` | `children, className` | Max-width wrapper |
| `Section` | `children, className, id` | Section wrapper with padding |

#### Section Components
| Component | Props | Description |
|-----------|-------|-------------|
| `HeroSection` | - | Hero with gradient bg and stats |
| `ProgramHighlightsCard` | - | Floating card in hero |
| `WhyProgramSection` | - | Feature cards grid |
| `WhatYouLearnSection` | - | Learning topics grid |
| `ThreeStepSection` | - | Timeline steps |
| `PanIndiaSection` | - | Campus gallery + stats |
| `SyllabusSection` | - | Accordion modules |
| `PlacementSuccessSection` | - | Company logos + testimonials |
| `PartnerInstitutionsSection` | - | College logos |
| `TestimonialsSection` | - | Student testimonials |
| `FounderSection` | - | Founder info + media |
| `NewsMediaSection` | - | News cards carousel |
| `InstagramSection` | - | Instagram posts |
| `LinkedInSection` | - | LinkedIn posts carousel |
| `BooksSection` | - | Book cards |
| `CertificatesSection` | - | Certificate showcase |
| `ContactFormSection` | - | Contact form with dark bg |

#### UI Components
| Component | Props | Description |
|-----------|-------|-------------|
| `FeatureCard` | `icon, title, description, color` | Colored feature card |
| `LearningCard` | `icon, title, description` | Learning topic card |
| `StepCard` | `number, title, items` | Step timeline card |
| `TestimonialCard` | `name, role, company, quote, image` | Testimonial card |
| `NewsCard` | `source, title, excerpt, link` | News article card |
| `BookCard` | `title, description, image` | Book showcase card |
| `StatCounter` | `value, suffix, label` | Animated counter |
| `SectionHeading` | `title, highlight, subtitle` | Reusable section header |

## 4. Animation Implementation Plan

| Interaction | Tech | Implementation |
|-------------|------|----------------|
| Page load fade | Framer Motion | `initial={{ opacity: 0 }} animate={{ opacity: 1 }}` |
| Hero text reveal | Framer Motion | `staggerChildren: 0.1`, `y: 20 -> 0` |
| Card hover lift | Tailwind + FM | `whileHover={{ y: -4 }}` |
| Scroll reveal | Framer Motion | `whileInView`, `viewport: { once: true }` |
| Stats counter | Custom Hook | `useCountUp(target, duration)` |
| Navbar scroll | React State | `useScroll` hook for shadow/border |
| Accordion expand | Framer Motion | `AnimatePresence` + height animation |
| Button hover | Tailwind | `hover:scale-[1.02]` + shadow |
| Image hover | Tailwind | `hover:scale-105` with overflow-hidden |
| Mobile menu | Framer Motion | Slide in from right |

### Animation Timing
- Fast: 150ms (micro-interactions)
- Normal: 300ms (standard transitions)
- Slow: 500ms (page transitions)
- Counter: 2000ms

### Easing
- Default: `[0.4, 0, 0.2, 1]` (ease-out)
- Bounce: `[0.68, -0.55, 0.265, 1.55]`

## 5. Project File Structure

```
app/
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn components
│   │   ├── layout/          # Navbar, Footer
│   │   └── shared/          # Reusable components
│   ├── sections/            # Page sections
│   │   ├── HeroSection.tsx
│   │   ├── WhyProgramSection.tsx
│   │   ├── WhatYouLearnSection.tsx
│   │   ├── ThreeStepSection.tsx
│   │   ├── PanIndiaSection.tsx
│   │   ├── SyllabusSection.tsx
│   │   ├── PlacementSuccessSection.tsx
│   │   ├── PartnerInstitutionsSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── FounderSection.tsx
│   │   ├── NewsMediaSection.tsx
│   │   ├── InstagramSection.tsx
│   │   ├── LinkedInSection.tsx
│   │   ├── BooksSection.tsx
│   │   ├── CertificatesSection.tsx
│   │   └── ContactFormSection.tsx
│   ├── hooks/
│   │   ├── useScrollPosition.ts
│   │   └── useCountUp.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
│   └── images/              # Static images
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

## 6. Package Installation

```bash
# Animation library
npm install framer-motion

# Icons
npm install lucide-react

# Utility
npm install clsx tailwind-merge
```

## 7. Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| Mobile | < 640px | Single column, hamburger menu |
| Tablet | 640-1024px | 2 columns, condensed nav |
| Desktop | > 1024px | Full layout, all features |

## 8. Performance Considerations

- Use `will-change` on animated elements
- Lazy load images below fold
- Use `viewport: { once: true }` for scroll animations
- Optimize images before adding to public folder
- Use CSS transforms instead of layout properties
