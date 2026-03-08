# Three Commas (三个逗号)

Modern company website for Three Commas Culture & Technology — 杭州三个逗号文化科技有限公司.

## Stack

- **Next.js 15** (App Router)
- **React 19**
- **Tailwind CSS**
- **Framer Motion**
- **Resend** (contact form email)

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Environment**

   Copy `.env.example` to `.env.local` and add your Resend API key:

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local`:

   ```
   RESEND_API_KEY=re_xxxx
   ```

   Get an API key at [resend.com](https://resend.com). For production, verify a domain in Resend so you can send to any recipient; the free tier may limit delivery otherwise.

3. **Run**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Features

- Sticky header with logo, nav, EN/中文 toggle (default 中文)
- Smooth scroll for anchor links
- Sections: Hero, What We Do, Technology Media, XR Studio, Technology, Selected Work, CTA, Footer
- Contact form (sends to mjyang45@gmail.com via Resend)
- Case study pages with real Bilibili thumbnails and links (`/cases/[slug]`)
- Responsive layout (desktop, tablet, mobile)

## Logo

Logo assets are in `public/logo.png` (white/reversed for dark theme). Replace with your own if needed.
