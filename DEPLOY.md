# Deployment Guide 🚀

## Quick Deploy to Vercel

### 1. Install Vercel CLI (if not already installed)

```bash
npm i -g vercel
```

### 2. Deploy

From the project root:

```bash
vercel
```

Follow the prompts:
- Set up and deploy: **Yes**
- Which scope: **Your Vercel account**
- Link to existing project: **No**
- Project name: **sobusy-me**
- Directory: **./** (current directory)
- Override settings: **No**

### 3. Add Environment Variables

In the Vercel dashboard:

1. Go to your project settings
2. Click "Environment Variables"
3. Add:
   - `SENDFOX_API_KEY`: Your SendFox API key
   - `SENDFOX_LIST_ID`: Your SendFox list ID

Or via CLI:

```bash
vercel env add SENDFOX_API_KEY
vercel env add SENDFOX_LIST_ID
```

Then redeploy:

```bash
vercel --prod
```

### 4. Add Custom Domain

In Vercel dashboard:
1. Go to project settings → Domains
2. Add `sobusy.me`
3. Follow DNS instructions

Or via CLI:

```bash
vercel domains add sobusy.me
```

Then update your DNS provider (inwx):
- Add A record pointing to Vercel's IP
- Or CNAME pointing to `cname.vercel-dns.com`

---

## Alternative: Deploy via GitHub

### 1. Create GitHub Repository

```bash
git init
git add .
git commit -m "Initial commit: SoBusy.Me landing page"
git remote add origin https://github.com/yourusername/sobusy-me.git
git push -u origin main
```

### 2. Connect to Vercel

1. Go to https://vercel.com
2. Click "Import Project"
3. Import your GitHub repository
4. Add environment variables
5. Deploy

Vercel will auto-deploy on every push to main.

---

## Pre-Deploy Checklist

- [ ] Test locally (`npm run dev`)
- [ ] Test email capture form
- [ ] Check mobile responsiveness
- [ ] Verify SEO meta tags
- [ ] Add SendFox credentials to `.env.local` (for local) and Vercel (for production)
- [ ] Test on different devices
- [ ] Check sloth emoji renders correctly 🦥

---

## Post-Deploy

1. **Test production site**
   - Submit test email
   - Check SendFox dashboard for new contact
   - Test on mobile

2. **Set up analytics** (optional)
   - Google Analytics
   - Vercel Analytics
   - Plausible

3. **Monitor**
   - Check Vercel logs for errors
   - Monitor SendFox contact growth
   - Track TikTok → landing page conversions

---

Mo approves. Ship it. 🦥
