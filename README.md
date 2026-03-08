# SoBusy.Me 🦥

**Your calendar's bodyguard.**

Fake meetings for your real calendar. Protect your focus time, dodge interruptions, look like a VP.

---

## Pre-MVP Phase

This is the landing page + email capture for TikTok testing.

### What's Working

- ✅ Clean landing page with Mo personality
- ✅ Email capture form (SendFox integration needed)
- ✅ Warm dark theme (#0A0A0A, #34D399 accent)
- ✅ Mobile-first responsive design
- ✅ SEO meta tags

### What's Next

1. **Wire up SendFox:**
   - Create a SendFox account: https://sendfox.com
   - Get your API key: https://sendfox.com/account/oauth
   - Create a list and note the list ID
   - Copy `.env.example` to `.env.local`
   - Add your credentials to `.env.local`

2. **Test locally:**
   ```bash
   npm run dev
   ```
   Visit http://localhost:3000 and test the email form

3. **Deploy to Vercel:**
   ```bash
   vercel
   ```
   Add environment variables in Vercel dashboard

4. **Point domain:**
   - Add `sobusy.me` to Vercel
   - Update DNS to point to Vercel

5. **Test with TikTok videos:**
   - Post content about Mo
   - Link to landing page
   - Track signups

---

## Dev Setup

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit: http://localhost:3000

---

## SendFox Integration

The API route is already set up at `app/api/subscribe/route.ts`.

Just add your credentials to `.env.local`:

```bash
SENDFOX_API_KEY=your_api_key_here
SENDFOX_LIST_ID=12345
```

The form will automatically start working.

---

## Tech Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** (warm dark theme)
- **SendFox** (email capture)
- **Vercel** (hosting)

---

## Brand Voice

**Mo the Sloth 🦥**

- Warm, funny, slightly sarcastic
- "So busy. So very, very busy."
- "Mo handles the rest."
- "Mo doesn't judge."

Keep it conversational, never corporate.

---

## Project Structure

```
workspace-sbm/
├── 01-Inputs/              # Concept docs (don't deploy)
├── app/
│   ├── layout.tsx          # Root layout + SEO
│   ├── page.tsx            # Landing page
│   └── globals.css         # Tailwind + custom styles
├── package.json
├── tsconfig.json
├── tailwind.config.ts      # Custom colors
└── README.md
```

---

Built with ☕️ by Mo the Sloth 🦥
