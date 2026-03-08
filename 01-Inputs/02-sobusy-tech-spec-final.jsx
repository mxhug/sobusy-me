import { useState } from "react";

const SECTIONS = [
  { id: "stack", label: "Tech Stack" },
  { id: "arch", label: "Architecture" },
  { id: "mvp", label: "MVP Scope" },
  { id: "phases", label: "Build Phases" },
];

const STACK = [
  {
    layer: "Frontend",
    color: "#34D399",
    choices: [
      {
        tech: "Next.js 14 (App Router)",
        why: "SSR for landing/SEO, client components for the app. Vercel deployment = zero DevOps. API routes built-in so no separate backend needed. Sonnet 4.5 generates excellent Next.js code.",
        alternatives: "Remix, SvelteKit — both fine but Next has the biggest ecosystem",
      },
      {
        tech: "TypeScript",
        why: "Non-negotiable. Calendar logic has dates, timezones, durations — you'll drown in bugs without types. Mo insists.",
        alternatives: "None. Use TypeScript.",
      },
      {
        tech: "Tailwind CSS + shadcn/ui",
        why: "Tailwind for fast styling. shadcn/ui gives you date pickers, dropdowns, dialogs, toast notifications — all the form components for meeting creation. Copy-paste, not a dependency.",
        alternatives: "Radix UI directly (shadcn is built on Radix)",
      },
    ],
  },
  {
    layer: "Backend / API",
    color: "#8B7355",
    choices: [
      {
        tech: "Next.js API Routes + Server Actions",
        why: "Keep it simple for MVP. API routes handle auth callbacks, calendar writes, and Stripe webhooks. Server Actions handle form submissions. No separate backend.",
        alternatives: "tRPC — nice-to-have for type safety, but adds complexity. Skip for MVP.",
      },
    ],
  },
  {
    layer: "Database",
    color: "#F59E0B",
    choices: [
      {
        tech: "Supabase (PostgreSQL)",
        why: "Hosted Postgres with auth built-in, generous free tier. Simple JS client. You only need 2 tables for MVP — users and meetings. Don't over-engineer this.",
        alternatives: "Neon (Postgres), PlanetScale (MySQL), Vercel Postgres",
      },
      {
        tech: "Prisma ORM",
        why: "Type-safe queries, easy migrations. Schema-first: define your model once, get types everywhere. Sonnet generates clean Prisma code.",
        alternatives: "Drizzle ORM (lighter) — also great",
      },
    ],
  },
  {
    layer: "Authentication",
    color: "#8b5cf6",
    choices: [
      {
        tech: "Supabase Auth",
        why: "Since you're on Supabase already. Email/password + Google OAuth. Google OAuth is both login AND calendar write permission in one flow.",
        alternatives: "Auth.js (NextAuth) — more flexible but more setup",
      },
      {
        tech: "Google OAuth (with calendar scope)",
        why: "Request calendar.events scope during sign-in. One OAuth flow = login + calendar access. No separate 'connect calendar' step.",
        alternatives: "None — fastest path to working calendar integration",
      },
    ],
  },
  {
    layer: "Calendar Integration",
    color: "#EF4444",
    choices: [
      {
        tech: "Google Calendar API (write-only for MVP)",
        why: "You only need to WRITE events. No reading their calendar. User picks a time → you create an event via API. Much simpler permissions scope.",
        alternatives: "None — primary integration",
      },
      {
        tech: ".ics file download (fallback)",
        why: "For Outlook, Apple Calendar, or anyone who won't grant Google OAuth. Generate a downloadable .ics file via the 'ics' npm package. Covers Microsoft users until Phase 2.",
        alternatives: "None — essential fallback",
      },
    ],
  },
  {
    layer: "Payments",
    color: "#ec4899",
    choices: [
      {
        tech: "Stripe",
        why: "Subscriptions, customer portal, webhook-driven plan management. Industry standard. Sonnet generates reliable Stripe code.",
        alternatives: "Lemon Squeezy — simpler, handles EU VAT automatically. Good for selling globally from CH.",
      },
    ],
  },
  {
    layer: "Hosting",
    color: "#6B7280",
    choices: [
      {
        tech: "Vercel",
        why: "Deploy Next.js with zero config. Free tier handles MVP traffic. Preview deployments per commit. No DevOps needed.",
        alternatives: "Netlify, Railway",
      },
    ],
  },
  {
    layer: "Meeting Name Library",
    color: "#F97316",
    choices: [
      {
        tech: "Curated JSON files (no AI for MVP)",
        why: "~100 meeting names per topic pack as JSON arrays. Randomize on server. Way faster to ship than AI. Add Claude Haiku for dynamic generation in Phase 2.",
        alternatives: "Claude Haiku API — save for Phase 2 when you want personalized names",
      },
    ],
  },
];

const MVP_SCOPE = {
  in: [
    { feature: "Landing page with Mo's personality", effort: "M", notes: "Hero: '🦥 So busy. So very, very busy.' Warm dark theme, sloth emoji branding, CTA to sign up." },
    { feature: "Email/password signup + Google OAuth", effort: "S", notes: "Supabase Auth. Google OAuth requests calendar.events scope." },
    { feature: "Create a fake meeting (manual)", effort: "S", notes: "Core feature. Pick date, time, duration → Mo puts it on your calendar." },
    { feature: "Meeting name suggestions OR custom input", effort: "S", notes: "Dropdown with 3 random suggestions from topic library + free text. Mo suggests, you decide." },
    { feature: "Topic packs (Generic, Finance, Marketing, HR, Tech)", effort: "S", notes: "Filters which names Mo suggests. Expandable later." },
    { feature: "Duration picker (15min–2hr)", effort: "S", notes: "Simple select. Defaults to user's preferred default." },
    { feature: "Google Calendar write integration", effort: "M", notes: "Create event via API. Sets status to 'Busy'. Mo handles the rest." },
    { feature: ".ics file download fallback", effort: "S", notes: "'ics' npm package. For non-Google users. 'Mo packed this for you.'" },
    { feature: "Recurring meeting toggle (weekly/biweekly)", effort: "S", notes: "Google Calendar RRULE support. Checkbox + frequency picker." },
    { feature: "Dashboard: your fake meetings", effort: "M", notes: "List upcoming fakes, delete, toggle. Empty state: 'No fake meetings yet. Mo is disappointed.'" },
    { feature: "Free tier: 3 meetings per week", effort: "S", notes: "Usage counter. Limit message: 'Mo says: 3 a week is a taste. Upgrade for the full escape.'" },
    { feature: "Paid tier: $12/mo unlimited (Shield)", effort: "M", notes: "Stripe Checkout + webhook. Customer portal for cancellation." },
    { feature: "Settings: timezone, default duration", effort: "S", notes: "Auto-detect timezone from browser. Editable." },
    { feature: "Meeting name library: 5 packs × ~100 names", effort: "M", notes: "Curated realistic names. Time-aware (no 'Q3 Review' in Q1). Boring and believable." },
  ],
  out: [
    { feature: "Smart auto-fill / gap detection", phase: "Phase 2", reason: "No market validation. Manual creation is what people actually do." },
    { feature: "Busyness dial", phase: "Phase 2", reason: "Requires smart-fill. Not needed for manual creation." },
    { feature: "Microsoft Graph API / Teams status", phase: "Phase 2", reason: "Azure AD adds complexity. .ics fallback covers Outlook for now." },
    { feature: "Slack status sync", phase: "Phase 2", reason: "Nice-to-have, not core." },
    { feature: "SMS/WhatsApp reminders (Alibi Kit)", phase: "Phase 2", reason: "Upsell tier, not MVP." },
    { feature: "Push notifications", phase: "Phase 2", reason: "Part of Alibi Kit." },
    { feature: "Email meeting confirmations", phase: "Phase 2", reason: "Part of Alibi Kit." },
    { feature: "AI-generated meeting names", phase: "Phase 2", reason: "Curated library is enough. AI adds cost + latency." },
    { feature: "Swiss German / multi-language names", phase: "Phase 2", reason: "Start with English + German packs." },
    { feature: "Video meeting simulator", phase: "Phase 3", reason: "The big feature — build after calendar is validated." },
    { feature: "Podcast-through-meeting / Roe Jogan", phase: "Phase 4", reason: "Premium entertainment tier." },
    { feature: "Mobile app / PWA", phase: "Phase 4", reason: "Web-first. Mobile later." },
  ],
};

const PHASES = [
  {
    phase: "Phase 1 — MVP",
    timeline: "2–3 weeks",
    color: "#F59E0B",
    goal: "Manual meeting creation + Google Calendar. Validate willingness to pay.",
    tasks: [
      "Next.js + Supabase + Prisma + Stripe boilerplate",
      "Supabase Auth (email + Google OAuth w/ calendar scope)",
      "Meeting creation form (date, time, duration, topic, name)",
      "Meeting name library (5 topic packs, ~100 names each)",
      "Google Calendar API: write event, set as Busy",
      ".ics file generation + download for non-Google users",
      "Recurring meeting option (weekly/biweekly via RRULE)",
      "Dashboard: list upcoming fake meetings, delete, toggle",
      "Free tier logic (3 meetings/week counter)",
      "Stripe subscription ($12/mo Shield) + customer portal",
      "Landing page with Mo personality + warm dark theme",
      "SEO: meta titles, descriptions, OG images with 🦥",
      "Launch: Product Hunt, Reddit, Hacker News, LinkedIn",
    ],
    milestone: "First paying users. Target: 50 free signups, 10 paid in first 2 weeks.",
  },
  {
    phase: "Phase 1.5 — Listen to Users",
    timeline: "+1–2 weeks",
    color: "#F97316",
    goal: "Ship what users actually ask for. Mo listens.",
    tasks: [
      "Collect feedback from first 50 users",
      "If users ask for auto-fill → build smart-fill engine",
      "If users ask for Teams → build Microsoft Graph integration",
      "If users ask for better names → add Claude Haiku API",
      "If users ask for mobile → build PWA wrapper",
      "Bug fixes, UX polish, onboarding improvements",
      "Add more topic packs based on what users choose most",
    ],
    milestone: "Feature direction validated by real user demand, not assumptions.",
  },
  {
    phase: "Phase 2 — Alibi Kit + Platform Expansion",
    timeline: "+3–4 weeks",
    color: "#3b82f6",
    goal: "Increase ARPU with $24/mo Shield+ tier.",
    tasks: [
      "Microsoft Graph API: Outlook calendar + Teams status sync",
      "Slack API: status sync ('In a Meeting')",
      "Twilio: SMS meeting reminders",
      "WhatsApp Business API: meeting notifications",
      "Email meeting confirmations (React Email + Resend)",
      "Push notifications (Firebase Cloud Messaging)",
      "'Sorry, in a meeting' auto-response mode",
      "Smart auto-fill engine (IF validated in Phase 1.5)",
      "AI meeting names via Claude Haiku 4.5",
      "Swiss German / DACH meeting name packs",
      "Additional topic packs (ESG, Crypto, Product, Legal)",
      "Custom meeting names + company name input",
    ],
    milestone: "Shield+ tier ($24/mo) converts 30%+ of Shield users.",
  },
  {
    phase: "Phase 3 — Meeting Simulator (Video)",
    timeline: "+6–8 weeks",
    color: "#8b5cf6",
    goal: "The viral feature. TikTok launch. $39/mo Performer tier.",
    tasks: [
      "Video meeting UI skins (Zoom, Teams, Google Meet, Slack)",
      "Pre-recorded participant video library",
      "AI audio for meeting conversation (TTS)",
      "Topic-based conversation scripts",
      "Webcam integration (user's face in meeting grid)",
      "Speaking animation + participant reactions",
      "'Great idea, [Name]!' interaction system",
      "Slide presentation overlay",
      "Upload custom slides + company logo",
      "Multi-language audio",
      "TikTok content production + launch campaign",
    ],
    milestone: "Viral TikTok moment. Performer tier drives new user acquisition.",
  },
  {
    phase: "Phase 4 — Premium + Scale",
    timeline: "+4–6 weeks",
    color: "#EF4444",
    goal: "Maximize LTV. $79/mo Executive tier.",
    tasks: [
      "Podcast-through-meeting mode (Roe Jogan feature)",
      "Premium character selection",
      "Up to 25 participants",
      "Meeting presets (save + reuse)",
      "PWA for mobile",
      "Analytics ('Mo says: you saved 14 hours this month')",
      "Referral program",
      "Team/enterprise plans",
    ],
    milestone: "Sustainable MRR growth. Power users on $79/mo.",
  },
];

const DB_SCHEMA = `// Prisma schema — SoBusy.Me MVP
// 2 tables. That's it. Mo keeps it simple.

model User {
  id              String    @id @default(cuid())
  email           String    @unique
  name            String?
  timezone        String    @default("Europe/Zurich")
  defaultDuration Int       @default(60)  // minutes
  plan            Plan      @default(FREE)
  stripeCustomerId   String?
  stripeSubId        String?
  googleAccessToken  String?  // encrypted
  googleRefreshToken String?  // encrypted
  createdAt       DateTime  @default(now())

  meetings        FakeMeeting[]
}

model FakeMeeting {
  id            String    @id @default(cuid())
  userId        String
  user          User      @relation(fields: [userId])
  title         String    // "Q3 Revenue Alignment"
  startTime     DateTime
  endTime       DateTime
  topic         Topic     @default(GENERIC)
  isRecurring   Boolean   @default(false)
  recurrence    String?   // "WEEKLY" or "BIWEEKLY"
  calendarEventId String? // Google Calendar event ID
  platform      Platform  @default(GOOGLE)
  isActive      Boolean   @default(true)
  createdAt     DateTime  @default(now())
}

enum Plan     { FREE, SHIELD }
enum Topic    { GENERIC, FINANCE, MARKETING, HR, TECH }
enum Platform { GOOGLE, ICS_DOWNLOAD }

// Mo approves. Ship it.`;

const FOLDER_STRUCTURE = `sobusy-me/
├── app/
│   ├── page.tsx              # Landing page (Mo's welcome)
│   ├── pricing/page.tsx      # Pricing (Free vs Shield)
│   ├── (app)/                # Auth-protected routes
│   │   ├── layout.tsx        # App shell with sidebar
│   │   ├── dashboard/
│   │   │   └── page.tsx      # "Your fake meetings" list
│   │   ├── new/
│   │   │   └── page.tsx      # "Create a fake meeting"
│   │   └── settings/
│   │       └── page.tsx      # Timezone, defaults
│   ├── api/
│   │   ├── auth/
│   │   │   └── callback/     # Google OAuth callback
│   │   ├── meetings/
│   │   │   ├── route.ts      # GET (list) + POST (create)
│   │   │   └── [id]/
│   │   │       └── route.ts  # DELETE + PATCH
│   │   ├── calendar/
│   │   │   ├── google.ts     # Write to Google Calendar
│   │   │   └── ics.ts        # Generate .ics download
│   │   └── stripe/
│   │       └── webhook.ts    # Stripe webhooks
│   └── layout.tsx            # Root layout + meta
├── lib/
│   ├── google-calendar.ts    # Google Calendar API client
│   ├── ics-generator.ts      # .ics file generation
│   ├── meeting-names/
│   │   ├── index.ts          # Random name picker
│   │   ├── generic.json      # "Cross-Functional Sync"
│   │   ├── finance.json      # "Q3 Revenue Alignment"
│   │   ├── marketing.json    # "Campaign Deep-Dive"
│   │   ├── hr.json           # "Talent Pipeline Review"
│   │   └── tech.json         # "Architecture Review"
│   ├── stripe.ts             # Stripe client + helpers
│   ├── db.ts                 # Prisma client
│   └── auth.ts               # Auth helpers
├── components/
│   ├── ui/                   # shadcn components
│   ├── meeting-form.tsx      # Create meeting form
│   ├── meeting-card.tsx      # Meeting list item
│   ├── topic-picker.tsx      # Topic dropdown
│   └── name-suggester.tsx    # Random name suggestions
├── prisma/
│   └── schema.prisma
└── package.json

// ~20 files. Mo says that's plenty.`;

const MEETING_FLOW = [
  { step: "1", actor: "User", action: "Clicks 'New Fake Meeting'", detail: "Opens meeting creation form" },
  { step: "2", actor: "User", action: "Picks date + time", detail: "shadcn date picker + time select" },
  { step: "3", actor: "User", action: "Picks topic (or leaves as Generic)", detail: "Dropdown: Generic, Finance, Marketing, HR, Tech" },
  { step: "4", actor: "Mo", action: "Suggests 3 random meeting names", detail: "Pulled from JSON library. User can click to use, or type their own." },
  { step: "5", actor: "User", action: "Picks or types a meeting name", detail: "'Q3 Pipeline Review' or 'Budget Alignment w/ APAC'" },
  { step: "6", actor: "User", action: "Picks duration", detail: "15/30/45/60/90/120 min. Defaults to user's preferred." },
  { step: "7", actor: "User", action: "Optional: toggle recurring", detail: "Checkbox + frequency picker (weekly/biweekly)" },
  { step: "8", actor: "User", action: "Clicks 'Book It'", detail: "Submit button. Mo takes over." },
  { step: "9", actor: "Mo", action: "Checks plan limits", detail: "Free: 3/week. Shield: unlimited." },
  { step: "10a", actor: "Mo", action: "Google connected → writes event to calendar", detail: "Google Calendar API. Event set as 'Busy'. Status: 'In a Meeting'." },
  { step: "10b", actor: "Mo", action: "No Google → generates .ics file", detail: "User downloads and imports into any calendar app." },
  { step: "11", actor: "Mo", action: "Saves meeting to database", detail: "For dashboard display and plan limit tracking." },
  { step: "12", actor: "App", action: "Shows confirmation toast", detail: "'Done. You're booked until 4pm. Go take a nap. 🦥'" },
];

const MICROCOPY = {
  seo: {
    title: "SoBusy.Me — Your calendar's bodyguard 🦥",
    description: "Create realistic fake meetings that protect your time. Look busy. Be free. Mo the Sloth approved.",
    ogTitle: "SoBusy.Me — So busy. So very, very busy. 🦥",
    ogDescription: "Fake meetings for your real calendar. Protect your focus time, dodge interruptions, look like a VP. Free to start.",
  },
  landing: {
    hero: "So busy. So very, very busy.",
    subhero: "Create realistic fake meetings on your calendar. Protect your time. Look important. Mo handles the rest.",
    cta: "Start Looking Busy",
    ctaSub: "Free. No credit card. Mo doesn't judge.",
    howItWorks: [
      { step: "Pick a time", desc: "Choose when you need to be 'unavailable'. Mo suggests a meeting name that sounds real." },
      { step: "Mo books it", desc: "One click. It's on your Google Calendar. Status: In a Meeting. You're untouchable." },
      { step: "Do your thing", desc: "Nap. Walk. Think. Work on what actually matters. Your calendar says you're busy." },
    ],
  },
  app: {
    dashboardEmpty: "No fake meetings yet. Mo is disappointed.",
    dashboardTitle: "Your meetings (the fake ones)",
    newMeetingTitle: "Create a fake meeting",
    newMeetingSubtitle: "Mo will handle the rest.",
    submitButton: "Book It 🦥",
    successToast: "Done. You're booked. Go take a nap.",
    deleteConfirm: "Delete this meeting? Mo worked hard on it.",
    recurringLabel: "Make it recurring (Mo recommends it)",
    topicLabel: "What kind of meeting?",
    nameLabel: "Meeting name",
    namePlaceholder: "Or let Mo suggest one...",
    freeLimit: "Mo says: 3 a week is a taste. Upgrade for the full escape.",
    upgradePrompt: "Mo's tired of limits. Unlimited fake meetings for $12/mo.",
    settingsTitle: "Settings",
    settingsSubtitle: "Tell Mo about your schedule.",
    loading: "Mo is preparing your alibi...",
    error: "Something went wrong. Even Mo makes mistakes.",
    icsDownload: "Mo packed this meeting as a file. Import it into your calendar.",
    loggedOutCta: "Sign in. Mo's waiting.",
  },
  emails: {
    welcome: {
      subject: "Welcome to SoBusy.Me. Mo's proud of you. 🦥",
      preview: "Your first fake meeting is on the house.",
    },
    weeklyDigest: {
      subject: "Mo's weekly report: {count} meetings dodged 🦥",
      preview: "You looked very busy this week. Mo approves.",
    },
    upgradeNudge: {
      subject: "Mo noticed you hit your limit again.",
      preview: "3 meetings a week isn't enough for someone this busy.",
    },
  },
  socialBios: {
    twitter: "🦥 Your calendar's bodyguard. Fake meetings for your real life. Mo approves. sobusy.me",
    tiktok: "fake meetings that look real 🦥 protecting your time, one fake sync at a time",
    linkedin: "SoBusy.Me — Calendar management for people who value their time. (Mo the Sloth, Chief Meeting Officer)",
    productHunt: "SoBusy.Me — Your calendar's bodyguard 🦥 Create realistic fake meetings that protect your time. Free tier, no credit card. Mo the Sloth approved.",
  },
};

export default function TechArchFinal() {
  const [activeSection, setActiveSection] = useState("stack");
  const [expandedItems, setExpandedItems] = useState({});
  const [showSchema, setShowSchema] = useState(false);
  const [showFolders, setShowFolders] = useState(false);
  const [showCopy, setShowCopy] = useState(null);

  const toggleExpand = (key) => {
    setExpandedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const CopyBlock = ({ label, obj }) => (
    <div style={{
      background: "#13120f", border: "1px solid #2a2520", borderRadius: "10px",
      padding: "20px", marginBottom: "10px",
    }}>
      <div style={{ fontSize: "10px", color: "#8B7355", letterSpacing: "2px", textTransform: "uppercase", fontFamily: "'Courier New', monospace", marginBottom: "10px", fontWeight: 700 }}>
        {label}
      </div>
      {Object.entries(obj).map(([key, val]) => (
        <div key={key} style={{ marginBottom: "8px" }}>
          {typeof val === "string" ? (
            <div style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
              <span style={{ fontSize: "11px", color: "#6B7280", fontFamily: "'Courier New', monospace", minWidth: "120px", flexShrink: 0 }}>{key}:</span>
              <span style={{ fontSize: "13px", color: "#d4cfc5", lineHeight: 1.5 }}>{val}</span>
            </div>
          ) : Array.isArray(val) ? (
            <div>
              <span style={{ fontSize: "11px", color: "#6B7280", fontFamily: "'Courier New', monospace" }}>{key}:</span>
              {val.map((item, i) => (
                <div key={i} style={{ fontSize: "13px", color: "#d4cfc5", padding: "4px 0 4px 128px", lineHeight: 1.5 }}>
                  {typeof item === "string" ? item : `${item.step}: ${item.desc}`}
                </div>
              ))}
            </div>
          ) : typeof val === "object" ? (
            <div>
              <span style={{ fontSize: "11px", color: "#6B7280", fontFamily: "'Courier New', monospace" }}>{key}:</span>
              {Object.entries(val).map(([k2, v2]) => (
                <div key={k2} style={{ display: "flex", gap: "8px", padding: "2px 0 2px 16px" }}>
                  <span style={{ fontSize: "11px", color: "#6B7280", fontFamily: "'Courier New', monospace", minWidth: "112px", flexShrink: 0 }}>{k2}:</span>
                  <span style={{ fontSize: "13px", color: "#d4cfc5", lineHeight: 1.5 }}>{v2}</span>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(180deg, #0A0A0A 0%, #0f0e0c 100%)",
      color: "#F5F0E8",
      fontFamily: "'Georgia', 'Times New Roman', serif",
    }}>

      {/* Header */}
      <div style={{ padding: "48px 24px 24px", textAlign: "center", borderBottom: "1px solid #2a2520" }}>
        <div style={{ fontSize: "40px", marginBottom: "4px" }}>🦥</div>
        <div style={{
          display: "inline-block", background: "#34D399", color: "#0A0A0A",
          padding: "4px 14px", fontSize: "10px", letterSpacing: "3px",
          textTransform: "uppercase", marginBottom: "16px", fontWeight: "bold",
          fontFamily: "'Courier New', monospace", borderRadius: "4px",
        }}>
          FINAL TECH SPEC — HAND THIS TO SONNET 4.5
        </div>
        <h1 style={{
          fontSize: "clamp(28px, 5vw, 44px)", fontWeight: 900,
          letterSpacing: "-1px", lineHeight: 1.1, margin: "8px 0",
        }}>
          SoBusy<span style={{ color: "#34D399" }}>.Me</span>
        </h1>
        <p style={{
          fontSize: "14px", color: "#6B7280", maxWidth: "600px",
          margin: "12px auto 0", lineHeight: 1.6, fontStyle: "italic",
        }}>
          Manual meeting creation. No smart-fill. No AI. No Microsoft.
          Pick a time. Get a name. Mo puts it on your calendar. Ship in 2–3 weeks.
        </p>

        <div style={{
          marginTop: "24px", display: "flex", gap: "0", justifyContent: "center",
          borderRadius: "8px", overflow: "hidden", border: "1px solid #2a2520",
          maxWidth: "560px", margin: "24px auto 0",
        }}>
          {SECTIONS.map((s) => (
            <button key={s.id} onClick={() => setActiveSection(s.id)} style={{
              flex: 1, padding: "12px 12px",
              background: activeSection === s.id ? "#8B7355" : "transparent",
              color: activeSection === s.id ? "#0A0A0A" : "#6B7280",
              border: "none", cursor: "pointer", fontSize: "11px", fontWeight: 700,
              letterSpacing: "1.5px", textTransform: "uppercase",
              fontFamily: "'Courier New', monospace", transition: "all 0.3s",
            }}>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "32px 24px", maxWidth: "880px", margin: "0 auto" }}>

        {/* TECH STACK */}
        {activeSection === "stack" && (
          <div>
            <div style={{
              background: "#34D39911", border: "1px solid #34D39933", borderRadius: "10px",
              padding: "16px 20px", marginBottom: "20px",
            }}>
              <div style={{ fontSize: "13px", color: "#9a9489", lineHeight: 1.6 }}>
                <span style={{ color: "#34D399", fontWeight: 700 }}>8 layers, no bloat.</span> Everything Mo needs to ship. Click each tech choice to expand the reasoning.
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {STACK.map((layer, li) => (
                <div key={li} style={{
                  background: "#13120f", border: "1px solid #1a1815",
                  borderRadius: "10px", padding: "20px",
                }}>
                  <div style={{
                    fontSize: "10px", color: layer.color, letterSpacing: "2px",
                    textTransform: "uppercase", fontWeight: 800, marginBottom: "12px",
                    fontFamily: "'Courier New', monospace",
                  }}>
                    {layer.layer}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {layer.choices.map((choice, ci) => {
                      const key = `${li}-${ci}`;
                      return (
                        <div key={ci} onClick={() => toggleExpand(key)} style={{
                          background: expandedItems[key] ? "#1a1815" : "#0f0e0c",
                          border: `1px solid ${expandedItems[key] ? "#2a2520" : "#1a1815"}`,
                          borderRadius: "8px", padding: "14px 18px", cursor: "pointer",
                          transition: "all 0.2s",
                        }}>
                          <div style={{ fontSize: "15px", fontWeight: 700, color: "#F5F0E8" }}>
                            {choice.tech}
                          </div>
                          {expandedItems[key] && (
                            <div style={{ marginTop: "10px" }}>
                              <div style={{ fontSize: "13px", color: "#9a9489", lineHeight: 1.6, marginBottom: "8px" }}>{choice.why}</div>
                              <div style={{ fontSize: "11px", color: "#6B7280", fontFamily: "'Courier New', monospace" }}>Alternatives: {choice.alternatives}</div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ARCHITECTURE */}
        {activeSection === "arch" && (
          <div>
            {/* User Flow */}
            <div style={{
              background: "#13120f", border: "1px solid #1a1815", borderRadius: "10px",
              padding: "24px", marginBottom: "16px",
            }}>
              <div style={{ fontSize: "10px", color: "#F59E0B", letterSpacing: "2px", textTransform: "uppercase", fontWeight: 800, marginBottom: "16px", fontFamily: "'Courier New', monospace" }}>
                Core Flow — Creating a Fake Meeting
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {MEETING_FLOW.map((step, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "flex-start", gap: "10px",
                    padding: "8px 12px", background: "#0A0A0A", borderRadius: "8px",
                    border: "1px solid #1a1815",
                  }}>
                    <div style={{
                      width: "26px", height: "26px", borderRadius: "50%", flexShrink: 0,
                      background: step.actor === "User" ? "#34D39922" : step.actor === "Mo" ? "#8B735522" : "#F59E0B22",
                      border: `1px solid ${step.actor === "User" ? "#34D39944" : step.actor === "Mo" ? "#8B735544" : "#F59E0B44"}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: step.actor === "Mo" ? "14px" : "10px", fontWeight: 800,
                      color: step.actor === "User" ? "#34D399" : step.actor === "Mo" ? "#8B7355" : "#F59E0B",
                    }}>
                      {step.actor === "Mo" ? "🦥" : step.step}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "13px", color: "#d4cfc5" }}>
                        <span style={{
                          fontSize: "10px", fontWeight: 700, letterSpacing: "1px",
                          color: step.actor === "User" ? "#34D399" : step.actor === "Mo" ? "#8B7355" : "#F59E0B",
                          fontFamily: "'Courier New', monospace",
                        }}>
                          {step.actor}
                        </span>
                        {" — "}{step.action}
                      </div>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "2px" }}>{step.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* System Overview */}
            <div style={{
              background: "#13120f", border: "1px solid #1a1815", borderRadius: "10px",
              padding: "24px", marginBottom: "16px",
            }}>
              <div style={{ fontSize: "10px", color: "#34D399", letterSpacing: "2px", textTransform: "uppercase", fontWeight: 800, marginBottom: "16px", fontFamily: "'Courier New', monospace" }}>
                System Overview
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {[
                  { from: "Browser", to: "Next.js (Vercel)", action: "User submits meeting form", color: "#34D399" },
                  { from: "Next.js", to: "Supabase Auth", action: "Verify session + get Google tokens", color: "#8b5cf6" },
                  { from: "Next.js", to: "Prisma → Postgres", action: "Check plan limits (3/week free)", color: "#F59E0B" },
                  { from: "Next.js", to: "Google Calendar API", action: "Create event (write-only)", color: "#EF4444" },
                  { from: "Next.js", to: "Prisma → Postgres", action: "Save meeting record", color: "#F59E0B" },
                  { from: "Next.js", to: "Browser", action: "Toast: 'Done. Go take a nap. 🦥'", color: "#34D399" },
                  { from: "—", to: "", action: "", color: "#2a2520" },
                  { from: "Next.js", to: "ics generator", action: "Generate .ics file (if no Google)", color: "#8B7355" },
                  { from: "Browser", to: "User's device", action: "Download .ics → import to any calendar", color: "#8B7355" },
                ].map((flow, i) => (
                  flow.from === "—" ? (
                    <div key={i} style={{ textAlign: "center", color: "#2a2520", fontSize: "11px", padding: "4px", letterSpacing: "2px", fontFamily: "'Courier New', monospace" }}>— OR (no Google) —</div>
                  ) : (
                    <div key={i} style={{
                      display: "flex", alignItems: "center", gap: "8px",
                      fontSize: "12px", padding: "6px 12px",
                      background: "#0A0A0A", borderRadius: "6px", border: "1px solid #1a1815",
                      flexWrap: "wrap",
                    }}>
                      <span style={{ color: flow.color, fontWeight: 700, minWidth: "110px", fontSize: "11px", fontFamily: "'Courier New', monospace" }}>{flow.from}</span>
                      <span style={{ color: "#2a2520" }}>→</span>
                      <span style={{ color: flow.color, fontWeight: 600, minWidth: "130px", fontSize: "11px", fontFamily: "'Courier New', monospace" }}>{flow.to}</span>
                      <span style={{ color: "#9a9489", flex: 1 }}>{flow.action}</span>
                    </div>
                  )
                ))}
              </div>
            </div>

            {/* DB Schema */}
            <div style={{ background: "#13120f", border: "1px solid #1a1815", borderRadius: "10px", padding: "20px", marginBottom: "16px" }}>
              <div onClick={() => setShowSchema(!showSchema)} style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: "10px", color: "#F59E0B", letterSpacing: "2px", textTransform: "uppercase", fontWeight: 800, fontFamily: "'Courier New', monospace" }}>
                  Prisma Schema — 2 tables ({showSchema ? "collapse" : "expand"})
                </div>
                <span style={{ color: "#6B7280" }}>{showSchema ? "▼" : "▶"}</span>
              </div>
              {showSchema && (
                <pre style={{
                  marginTop: "16px", fontSize: "11px", color: "#9a9489", lineHeight: 1.6,
                  overflow: "auto", whiteSpace: "pre-wrap", background: "#0A0A0A",
                  padding: "16px", borderRadius: "8px", border: "1px solid #1a1815", maxHeight: "500px",
                  fontFamily: "'Courier New', monospace",
                }}>{DB_SCHEMA}</pre>
              )}
            </div>

            {/* Folder Structure */}
            <div style={{ background: "#13120f", border: "1px solid #1a1815", borderRadius: "10px", padding: "20px" }}>
              <div onClick={() => setShowFolders(!showFolders)} style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: "10px", color: "#34D399", letterSpacing: "2px", textTransform: "uppercase", fontWeight: 800, fontFamily: "'Courier New', monospace" }}>
                  Project Structure — ~20 files ({showFolders ? "collapse" : "expand"})
                </div>
                <span style={{ color: "#6B7280" }}>{showFolders ? "▼" : "▶"}</span>
              </div>
              {showFolders && (
                <pre style={{
                  marginTop: "16px", fontSize: "11px", color: "#9a9489", lineHeight: 1.6,
                  overflow: "auto", whiteSpace: "pre-wrap", background: "#0A0A0A",
                  padding: "16px", borderRadius: "8px", border: "1px solid #1a1815", maxHeight: "500px",
                  fontFamily: "'Courier New', monospace",
                }}>{FOLDER_STRUCTURE}</pre>
              )}
            </div>
          </div>
        )}

        {/* MVP SCOPE */}
        {activeSection === "mvp" && (
          <div>
            {/* Microcopy Reference */}
            <div style={{ marginBottom: "24px" }}>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "16px" }}>
                {["seo", "landing", "app", "emails", "socialBios"].map((key) => (
                  <button key={key} onClick={() => setShowCopy(showCopy === key ? null : key)} style={{
                    padding: "8px 14px", background: showCopy === key ? "#8B7355" : "#13120f",
                    color: showCopy === key ? "#0A0A0A" : "#8B7355",
                    border: "1px solid #2a2520", borderRadius: "6px", cursor: "pointer",
                    fontSize: "11px", fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase",
                    fontFamily: "'Courier New', monospace", transition: "all 0.2s",
                  }}>
                    🦥 {key} copy
                  </button>
                ))}
              </div>
              {showCopy && <CopyBlock label={`${showCopy} — Mo's Voice`} obj={MICROCOPY[showCopy]} />}
            </div>

            {/* In Scope */}
            <div style={{
              background: "#13120f", border: "1px solid #34D39933", borderRadius: "10px",
              padding: "20px", marginBottom: "16px",
            }}>
              <div style={{ fontSize: "10px", color: "#34D399", letterSpacing: "2px", textTransform: "uppercase", fontWeight: 800, marginBottom: "16px", fontFamily: "'Courier New', monospace" }}>
                ✓ In Scope — 14 features
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {MVP_SCOPE.in.map((item, i) => (
                  <div key={i} style={{
                    display: "flex", gap: "8px", alignItems: "flex-start",
                    padding: "10px 14px", background: "#0A0A0A", borderRadius: "8px", border: "1px solid #1a1815",
                  }}>
                    <span style={{
                      fontSize: "10px", fontWeight: 800, padding: "2px 6px", borderRadius: "4px",
                      flexShrink: 0, marginTop: "2px",
                      background: item.effort === "S" ? "#34D39922" : "#F59E0B22",
                      color: item.effort === "S" ? "#34D399" : "#F59E0B",
                      border: `1px solid ${item.effort === "S" ? "#34D39944" : "#F59E0B44"}`,
                      fontFamily: "'Courier New', monospace",
                    }}>{item.effort}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "13px", color: "#d4cfc5" }}>{item.feature}</div>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "2px" }}>{item.notes}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Out of Scope */}
            <div style={{
              background: "#13120f", border: "1px solid #EF444433", borderRadius: "10px",
              padding: "20px",
            }}>
              <div style={{ fontSize: "10px", color: "#EF4444", letterSpacing: "2px", textTransform: "uppercase", fontWeight: 800, marginBottom: "16px", fontFamily: "'Courier New', monospace" }}>
                ✗ Out of Scope — with reasons
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {MVP_SCOPE.out.map((item, i) => (
                  <div key={i} style={{
                    padding: "10px 14px", background: "#0A0A0A", borderRadius: "8px",
                    border: "1px solid #1a1815", display: "flex", gap: "10px", alignItems: "flex-start",
                  }}>
                    <span style={{
                      fontSize: "9px", fontWeight: 700, padding: "2px 6px", borderRadius: "4px",
                      flexShrink: 0, marginTop: "2px", background: "#1a1815",
                      border: "1px solid #2a2520", color: "#6B7280", whiteSpace: "nowrap",
                      fontFamily: "'Courier New', monospace",
                    }}>{item.phase}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "12px", color: "#9a9489" }}>{item.feature}</div>
                      <div style={{ fontSize: "11px", color: "#4a4540", marginTop: "2px" }}>{item.reason}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* BUILD PHASES */}
        {activeSection === "phases" && (
          <div>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "24px" }}>
              {PHASES.map((phase, i) => (
                <div key={i} style={{
                  background: "#13120f", border: `1px solid ${phase.color}22`,
                  borderRadius: "10px", padding: "24px",
                }}>
                  <div style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    flexWrap: "wrap", gap: "8px", marginBottom: "8px",
                  }}>
                    <div style={{ fontSize: "10px", color: phase.color, letterSpacing: "2px", textTransform: "uppercase", fontWeight: 800, fontFamily: "'Courier New', monospace" }}>
                      {phase.phase}
                    </div>
                    <span style={{
                      fontSize: "10px", padding: "3px 10px", background: "#1a1815",
                      border: "1px solid #2a2520", borderRadius: "4px", color: "#6B7280",
                      fontFamily: "'Courier New', monospace",
                    }}>{phase.timeline}</span>
                  </div>
                  <div style={{
                    fontSize: "16px", fontWeight: 700, color: "#F5F0E8",
                    marginBottom: "12px",
                  }}>{phase.goal}</div>
                  <div style={{
                    display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                    gap: "4px", marginBottom: "16px",
                  }}>
                    {phase.tasks.map((task, ti) => (
                      <div key={ti} style={{
                        fontSize: "12px", color: "#9a9489", padding: "4px 0",
                        display: "flex", gap: "6px",
                      }}>
                        <span style={{ color: phase.color, flexShrink: 0 }}>□</span> {task}
                      </div>
                    ))}
                  </div>
                  <div style={{
                    padding: "10px 14px", background: phase.color + "11",
                    border: `1px solid ${phase.color}33`, borderRadius: "8px",
                    fontSize: "12px", color: "#9a9489",
                  }}>
                    <span style={{ color: phase.color, fontWeight: 700 }}>Milestone:</span> {phase.milestone}
                  </div>
                </div>
              ))}
            </div>

            {/* Sonnet Prompts */}
            <div style={{
              background: "#13120f", border: "1px solid #2a2520",
              borderRadius: "10px", padding: "24px",
            }}>
              <div style={{ fontSize: "10px", color: "#34D399", letterSpacing: "3px", textTransform: "uppercase", fontWeight: 800, marginBottom: "16px", fontFamily: "'Courier New', monospace" }}>
                🦥 Prompting Sonnet 4.5 — Build Order
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                  { step: "1", task: "Scaffold", prompt: "\"Set up a Next.js 14 App Router project called 'sobusy-me' with TypeScript, Tailwind, shadcn/ui, Prisma, and Supabase. Here's my Prisma schema: [paste schema]. Initialize shadcn components: button, input, select, dialog, calendar, toast, dropdown-menu. Use a warm dark theme: background #0A0A0A, card #13120f, borders #2a2520, accent green #34D399, text cream #F5F0E8, secondary text #6B7280.\"" },
                  { step: "2", task: "Auth", prompt: "\"Add Supabase Auth with email/password and Google OAuth. On Google OAuth, request the calendar.events scope. Store access + refresh tokens encrypted in the User table. Create middleware protecting /dashboard, /new, /settings routes. Login page should show '🦥 Sign in. Mo's waiting.' as the heading.\"" },
                  { step: "3", task: "Meeting Form", prompt: "\"Build a meeting creation page at /new. Heading: 'Create a fake meeting' with subtitle 'Mo will handle the rest.' Form: date picker, time picker, topic dropdown (Generic/Finance/Marketing/HR/Tech), meeting name field with 3 random suggestions from JSON + free text input (placeholder: 'Or let Mo suggest one...'), duration select (15/30/45/60/90/120 min), recurring toggle with label 'Make it recurring (Mo recommends it)'. Submit button says 'Book It 🦥'. On submit call POST /api/meetings.\"" },
                  { step: "4", task: "Calendar API", prompt: "\"Build POST /api/meetings. It should: check user plan (free = max 3/week, count from DB), create a Google Calendar event using stored OAuth tokens (set event status to 'busy', add a generic description), save meeting to database, return success. If no Google tokens, generate an .ics file via the 'ics' npm package instead. Success toast: 'Done. You're booked. Go take a nap. 🦥'. Free limit toast: 'Mo says: 3 a week is a taste. Upgrade for the full escape.'\"" },
                  { step: "5", task: "Dashboard", prompt: "\"Build /dashboard. Heading: 'Your meetings (the fake ones)'. List all user's fake meetings sorted by startTime. Each card shows: title, date/time, duration, topic badge, recurring badge if applicable. Actions: delete (removes from Google Calendar + DB, confirm dialog: 'Delete this meeting? Mo worked hard on it.'), toggle active/inactive. Empty state: 'No fake meetings yet. Mo is disappointed.' with a CTA to /new.\"" },
                  { step: "6", task: "Stripe", prompt: "\"Add Stripe subscription. Plans: Free (3 meetings/week), Shield ($12/mo, unlimited). Build /pricing page showing both plans. Free plan CTA: 'Start Looking Busy'. Shield CTA: 'Upgrade — Mo's tired of limits'. Add Stripe Checkout, webhook handler for subscription events, and customer portal link in /settings. When free users hit limit, show upgrade prompt: 'Mo says: 3 a week is a taste. Upgrade for the full escape.'\"" },
                  { step: "7", task: "Landing Page", prompt: "\"Build landing page for SoBusy.Me. Dark warm theme (#0A0A0A background). Hero: large '🦥' emoji, headline 'So busy. So very, very busy.', subheadline 'Create realistic fake meetings on your calendar. Protect your time. Look important. Mo handles the rest.' CTA button: 'Start Looking Busy' (green #34D399), sub-CTA text: 'Free. No credit card. Mo doesn't judge.' How it works section with 3 steps: 1) Pick a time 2) Mo books it 3) Do your thing. Simple pricing section. Meta title: 'SoBusy.Me — Your calendar's bodyguard 🦥'. Meta description: 'Create realistic fake meetings that protect your time. Look busy. Be free. Mo the Sloth approved.'\"" },
                  { step: "8", task: "Meeting Names", prompt: "\"Create 5 JSON files in lib/meeting-names/ with ~100 realistic meeting names each for: generic.json, finance.json, marketing.json, hr.json, tech.json. Names should sound like real calendar entries — boring, believable, corporate. Vary between 1:1s, group meetings, reviews, syncs, standups, deep-dives, retros, planning sessions. Examples: 'Q3 Pipeline Alignment', 'Cross-Functional Sync', 'Budget Review w/ Finance', 'Sprint Retrospective', 'Talent Acquisition Strategy'. Make them so boring that nobody would ever question them.\"" },
                ].map((item, i) => (
                  <div key={i} style={{
                    padding: "16px 18px", background: "#0A0A0A", borderRadius: "8px",
                    border: "1px solid #1a1815",
                  }}>
                    <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "8px" }}>
                      <span style={{
                        fontSize: "10px", fontWeight: 800, padding: "3px 8px", borderRadius: "4px",
                        background: "#34D39922", color: "#34D399", border: "1px solid #34D39944",
                        fontFamily: "'Courier New', monospace",
                      }}>Step {item.step}</span>
                      <span style={{ fontSize: "14px", fontWeight: 700, color: "#F5F0E8" }}>{item.task}</span>
                    </div>
                    <div style={{ fontSize: "12px", color: "#8B7355", lineHeight: 1.7, fontStyle: "italic" }}>
                      {item.prompt}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={{
        textAlign: "center", padding: "48px 24px",
        borderTop: "1px solid #1a1815", marginTop: "48px",
      }}>
        <div style={{ fontSize: "24px", marginBottom: "8px" }}>🦥</div>
        <div style={{ fontSize: "11px", color: "#3a3530", letterSpacing: "2px", fontFamily: "'Courier New', monospace" }}>
          SOBUSY.ME — FINAL TECH SPEC — MARCH 2026
        </div>
      </div>
    </div>
  );
}
