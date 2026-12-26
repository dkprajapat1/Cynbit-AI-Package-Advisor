# Cynbit AI Package Advisor

A Next.js (App Router, JavaScript) prototype for **Cynbit Technologies** that pairs a faithful recreation of the Website Development landing section with an AI-powered Package Advisor modal backed by Google Gemini (`@google/genai`).

## Tech Stack

- **Framework:** Next.js 15 (App Router, JavaScript only)
- **Styling:** Tailwind CSS v4 (`app/globals.css`)
- **Backend:** Next.js Route Handler (`app/api/recommend/route.js`)
- **AI SDK:** `@google/genai` (`gemini-3.5-flash-lite`)

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Add your Google Gemini API key to `.env.local` (never commit `.env.local` or prefix the key with `NEXT_PUBLIC_`):
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
   See `.env.example` for reference.

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## Architecture Overview

- `app/page.js` & `app/globals.css`: Landing page matching the Cynbit Technologies Website Development hero and Offer Overview card.
- `components/PackageAdvisor.js`: Floating action button (`Confused? Let us help`) and centered glassmorphism modal styled with Tailwind CSS, handling the 5-step requirement form, loading state, structured recommendation view, and error/retry states.
- `lib/packages.js`: Centralized package catalog, add-ons, maintenance plans, and `getPackages()` async data-access function (isolated for easy database replacement in production).
- `app/api/recommend/route.js`: `POST /api/recommend` endpoint that validates and sanitizes user input, fetches packages via `getPackages()`, sends a single structured JSON request to Gemini, and computes all final pricing on the server using the official catalog.
