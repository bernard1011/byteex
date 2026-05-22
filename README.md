# BYTEEX — Product Page

A pixel-perfect implementation of the BYTEEX loungewear product page built with Next.js 14, TypeScript, Tailwind CSS, and Contentful CMS.

## Tech Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** — utility-first styling with custom BYTEEX brand tokens
- **Framer Motion** — smooth animations and transitions
- **Contentful** — Headless CMS for all dynamic content
- **Vercel** — recommended deployment platform

## Getting Started

### 1. Clone & install

```bash
git clone https://github.com/YOUR_USERNAME/byteex.git
cd byteex
npm install
```

### 2. Set up Contentful

1. Create a free account at [contentful.com](https://www.contentful.com)
2. Create a new Space named `byteex`
3. Create the following **Content Models**:

| Model ID    | Fields                                                               |
|-------------|----------------------------------------------------------------------|
| `siteConfig`| announcementBar (Text), heroHeadline (Text), ctaText (Text), founderName (Text), founderStory (Long Text), ctaReviewText (Text) |
| `feature`   | icon (Text), title (Text), description (Long Text)                   |
| `review`    | authorName (Text), stars (Integer), body (Long Text), totalReviews (Text) |
| `faq`       | question (Text), answer (Long Text)                                  |
| `greenStat` | value (Text), label (Text), unit (Text)                              |

4. Add your content entries
5. Go to **Settings → API Keys** and copy your Space ID and Delivery API token

### 3. Configure environment variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```env
CONTENTFUL_SPACE_ID=your_space_id_here
CONTENTFUL_ACCESS_TOKEN=your_delivery_api_token_here
```

> **Note:** The app works without Contentful — it ships with realistic fallback data so you can preview it immediately.

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
byteex/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page (async data fetching)
│   └── globals.css
├── components/
│   ├── AnnouncementBar.tsx # Scrolling top ticker
│   ├── Header.tsx          # Sticky nav with mobile menu
│   ├── Hero.tsx            # Hero section with image collage
│   ├── PressBar.tsx        # "As seen in" press logos
│   ├── ProductFeatures.tsx # Features list + image carousel
│   ├── BrandStory.tsx      # Founder story section
│   ├── HowItWorks.tsx      # 3-step comfort process
│   ├── Reviews.tsx         # Photo grid + review cards
│   ├── FAQ.tsx             # Accordion FAQ
│   ├── GreenImpact.tsx     # Sustainability stats
│   ├── FinalCTA.tsx        # Collection CTA
│   └── Footer.tsx          # Site footer
└── lib/
    └── contentful.ts       # CMS client + typed fetchers + fallback data
```

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in Vercel dashboard:
# CONTENTFUL_SPACE_ID
# CONTENTFUL_ACCESS_TOKEN
```

## Git Workflow

```bash
# Feature branches
git checkout -b feature/hero-section
git add .
git commit -m "feat: add Hero section with CMS-driven headline"
git push origin feature/hero-section
# → open PR → merge to main
```

Commit convention: `feat:` / `fix:` / `chore:` / `style:` / `refactor:`

## Performance

- `next/image` on all images (lazy load, WebP, blur placeholder)
- ISR with `revalidate = 60` — content updates without redeployment
- Tailwind CSS purges unused styles in production
- `framer-motion` lazy loads animations only when in viewport

## Submission

1. Push repo to GitHub and grant access to `DEV@byteex.co`
2. Email `GUEN@byteex.co` with:
   - GitHub repo link
   - Live Vercel URL
   - Any notes about the implementation
