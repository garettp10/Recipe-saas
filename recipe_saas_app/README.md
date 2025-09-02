# Recipe SaaS App

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```

2. Add environment variables:
   - `OPENAI_API_KEY` (from OpenAI)
   - `STRIPE_SECRET_KEY` (from Stripe)
   - `NEXT_PUBLIC_STRIPE_KEY` (from Stripe)

3. Run locally:
   ```bash
   npm run dev
   ```

4. Deploy with Vercel:
   - Connect GitHub repo to Vercel
   - Add env vars in Vercel dashboard

## Features
- Quiz onboarding for personalization
- AI-powered recipe generation
- Step-by-step tutorial pages
- Subscription billing (Stripe integration placeholder)
