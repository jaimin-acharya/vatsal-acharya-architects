## Anti Gravity Prompt — Convert Existing Stitch Design into a Fully Functional Website

I have already completed the full UI/UX design for **Vatsal Acharya Architects** in Stitch. Your task is to convert that exact design into a production-ready, fully functional website while preserving the layout, typography, spacing, colors, and animations exactly as designed.

---

## Objective

Transform the provided Stitch design into a pixel-perfect website with smooth animations, responsive behavior, and real functionality.

**Do not redesign anything.** Use the Stitch design as the single source of truth.

---

## Tech Stack

* Next.js 15 (App Router)
* TypeScript
* Tailwind CSS
* Framer Motion
* GSAP + ScrollTrigger
* Lenis smooth scrolling
* shadcn/ui
* Resend or Nodemailer for contact form
* React Hook Form + Zod
* Lucide React icons

---

## Development Instructions

1. Analyze the Stitch design and replicate it exactly.
2. Maintain all:

   * Typography
   * Colors
   * Margins and spacing
   * Border radii
   * Hover states
   * Animations
   * Responsive layouts
3. Write clean, modular, production-ready code.
4. Use reusable components.
5. Optimize performance and SEO.
6. Ensure all interactions work correctly.

---

## Required Features

### Global

* Smooth scrolling with Lenis
* Page transitions
* Custom loading screen
* Scroll progress indicator
* SEO metadata
* Sitemap and robots.txt
* Dark mode if present in the design

### Home Page

* Hero section
* About preview
* Featured projects
* Services
* Design process timeline
* Testimonials
* Contact CTA

### Projects

* Portfolio listing page
* Dynamic project detail pages

### Contact

* Working contact form
* Email notifications
* WhatsApp CTA
* Google Maps embed

### CMS/Data

* Store project data in structured JSON/TypeScript objects
* Easily expandable to a headless CMS later

---

## Animation Requirements

Recreate all animations from the Stitch design exactly, including:

* Loader animations
* Text reveal effects
* Parallax scrolling
* Fade and slide transitions
* Hover interactions
* Staggered card entrances
* Image zoom effects
* Sticky sections

Animations should feel premium, smooth, and performant.

---

## Functional Requirements

* Fully responsive across desktop, tablet, and mobile
* Contact form submits successfully
* Navigation works on all pages
* Images are optimized using Next Image
* Accessibility best practices followed
* Lighthouse score above 95

---

## Folder Structure

```bash
app/
components/
data/
lib/
public/
types/
hooks/
```

---

## Output Expectations

Generate a complete working codebase that includes:

* All pages
* All components
* Animation logic
* Project data
* Contact form backend
* SEO configuration
* Responsive styles

---

