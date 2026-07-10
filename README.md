# ClearHealth Initiative - Static Site

A health literacy and patient advocacy website. This is a static version ready for deployment on Netlify, Vercel, or any static hosting provider.

## Structure

```
prod-clear-health-initiative/
├── index.html          # Main HTML file (single-page app)
├── css/
│   └── styles.css      # Stylesheet
├── js/
│   └── app.js          # JavaScript (translations, navigation, modals)
├── images/
│   └── logo.png        # Logo and images
├── _redirects          # Netlify redirect rules
└── README.md
```

## Deployment

### Option 1: Netlify (Recommended)

1. Push this folder to a GitHub repository
2. Go to [netlify.com](https://netlify.com) and sign up with GitHub
3. Click **"Add new site"** → **"Import an existing project"**
4. Select your repository
5. Settings:
   - **Build command:** (leave empty)
   - **Publish directory:** `.` or `/`
6. Click **Deploy**
7. Add your custom domain in Site Settings → Domain Management

### Option 2: Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repo
3. Framework Preset: **Other**
4. Deploy
5. Add custom domain in Settings → Domains

### Option 3: Porkbun Static Hosting

1. In Porkbun, go to your domain → **Web Hosting**
2. Enable free static hosting
3. Upload all files via their file manager or FTP

### Option 4: GitHub Pages

1. Push to GitHub
2. Go to repo Settings → Pages
3. Set source to main branch
4. Your site will be at `https://username.github.io/repo-name`

## Custom Domain Setup

After deploying, add your domain (e.g., `clearhealthinitiative.org`):

1. In your hosting provider, add the custom domain
2. In Porkbun DNS, add the records they provide (usually CNAME or A records)
3. Wait for DNS propagation (5-30 minutes)
4. HTTPS is automatically enabled

## Features

- 🌐 Bilingual support (English/Spanish)
- 📱 Responsive design
- ♿ Accessible
- 🔒 Privacy-focused (no analytics, no cookies)
- 📝 Ambassador applications via Google Forms

## No Server Required

This site is 100% static. The Google Form handles all data collection externally.
