# Samiksha Shelar — Personal Portfolio Website

A responsive, accessible, single-page personal portfolio built with **vanilla HTML5, CSS3, and ES6+ JavaScript** (zero frameworks, zero build steps), paired with a resume-grounded **"Ask about me" Gemini AI assistant**.

---

## Project Structure

```text
Portfolio/
├── index.html                    # Semantic HTML5, SEO meta, OG/Twitter tags, JSON-LD schema
├── .gitignore                    # Excludes config.local.js and .env files
├── config.local.example.js       # Template for optional local-only Gemini testing
├── README.md
├── assets/
│   ├── favicon.svg
│   └── images/                   # Project SVG preview illustrations (replace with screenshots)
├── content/
│   └── knowledge.json            # Ground-truth resume & project facts used by the chatbot
├── css/
│   ├── variables.css             # Design tokens + light/dark themes
│   ├── base.css                  # Reset, typography, focus rings, scroll-reveal & reduced motion
│   ├── layout.css                # Container, sticky navbar, mobile drawer, footer
│   ├── components.css            # Hero, about, skills, timeline, projects, credentials, contact
│   └── chatbot.css               # Floating launcher, chat panel, typing dots, mobile full-screen
├── js/
│   ├── data.js                   # Single source of truth for portfolio UI & configuration
│   ├── animations.js             # IntersectionObserver scroll reveals & active nav tracking
│   ├── chatbot.js                # Gemini API client, safe Markdown renderer, rate limiter
│   └── main.js                   # Theme toggle, dynamic rendering, project filters, form validation
└── proxy/
    ├── cloudflare-worker.js      # Recommended serverless Gemini proxy
    └── netlify-chat.js           # Alternative Netlify Function proxy
```

---

## 1. Local Development Setup

Because the site uses ES6 modules (`type="module"`) and fetches `/content/knowledge.json`, serve it over HTTP rather than opening `index.html` via `file://`:

```bash
# Option A: Python 3
python -m http.server 8080

# Option B: Node.js (no install needed)
npx serve .
```

Then visit `http://localhost:8080`.

---

## 2. Checklist of `TODO` Items to Complete

1. **Resume PDF**: Copy your resume PDF to `assets/resume.pdf` so the **Download Resume** button downloads your file.
2. **Email Address**: `js/data.js`, `index.html`, and `content/knowledge.json` currently use `samikshashelar078@email.com` as printed on your resume—verify whether the domain should be `@gmail.com`.
3. **Project Links & Screenshots**: In `js/data.js` (`PROJECTS`), fill in `githubUrl`, `liveUrl` (if hosted), and replace the placeholder SVG previews in `assets/images/` with real screenshots if desired.
4. **Contact Form Endpoint**: Create a free form at [Formspree](https://formspree.io/) and paste your endpoint URL into `CONTACT_CONFIG.formspreeEndpoint` in `js/data.js`. Until then, submitting the form opens a pre-filled `mailto:` email draft.

---

## 3. How to Edit Portfolio Content

Update **both** files when adding projects, skills, or milestones so the UI and chatbot stay in sync:

- **`js/data.js`**: Controls the rendered Hero facts, Soft Skills, Skill Categories, Education Timeline, Project cards & tags, Certifications, Achievements, and Contact/Chatbot config.
- **`content/knowledge.json`**: Controls the facts the Gemini chatbot is allowed to reference when answering visitor questions.

---

## 4. Chatbot Setup & API Key Security

> **Never commit an API key into `js/data.js`, `js/chatbot.js`, or any frontend file.** Anything shipped to the browser can be read by every visitor.

### Option A (Recommended for Production): Cloudflare Worker Proxy

1. Create a free [Cloudflare Workers](https://workers.cloudflare.com/) account and create a new Worker (or use Wrangler CLI).
2. Paste the contents of `proxy/cloudflare-worker.js` into the Worker.
3. Add your Gemini API key as an encrypted environment secret named **`GEMINI_API_KEY`** (and optionally **`ALLOWED_ORIGIN`** set to your deployed portfolio URL, e.g. `https://samikshashelar078.github.io`).
4. Copy your Worker URL (e.g., `https://portfolio-gemini-proxy.yourname.workers.dev`) into `CHATBOT_CONFIG.proxyUrl` in `js/data.js`.

### Option B: Netlify Function Proxy

1. Move/copy `proxy/netlify-chat.js` to `netlify/functions/chat.js`.
2. In Netlify **Site configuration → Environment variables**, add `GEMINI_API_KEY`.
3. Set `CHATBOT_CONFIG.proxyUrl = '/.netlify/functions/chat'` in `js/data.js`.

### Option C (Local Testing Only): `config.local.js`

1. Copy `config.local.example.js` to `config.local.js` (already ignored by `.gitignore`).
2. Paste your Gemini API key into `config.local.js` for local browser testing.
3. Uncomment `<script src="config.local.js" defer></script>` near the bottom of `index.html` while testing locally, and re-comment it before committing/deploying.
4. Always use Option A or B in production.

### Required Google AI Studio / Cloud Console Key Restrictions

In **Google Cloud Console → APIs & Services → Credentials**, configure your Gemini API key:
- **Application restrictions**: Set **HTTP referrers (websites)** and allow only your deployed domain(s) (or restrict server-side usage if using a proxy).
- **API restrictions**: Restrict the key to **Generative Language API** only.
- **Quotas**: Set per-minute and daily request quota caps to prevent unexpected usage spikes.

> **Model note**: Per Google's Gemini API documentation, `gemini-2.5-flash` is deprecated and routes to `gemini-3.5-flash-lite`. The chatbot defaults to **`gemini-3.5-flash-lite`** and can be switched to **`gemini-3.8-flash`** in `js/data.js` (`CHATBOT_CONFIG.model`).

---

## 5. Hosting & Deployment

- **GitHub Pages**: Push this repository to GitHub (e.g., `samikshashelar078.github.io`), go to **Settings → Pages**, and deploy from the `main` branch (`/ (root)`). Pair with the Cloudflare Worker proxy for the chatbot.
- **Netlify**: Connect the GitHub repo (leave Build Command blank and Publish Directory as `.`), place `proxy/netlify-chat.js` at `netlify/functions/chat.js`, and add `GEMINI_API_KEY` in environment variables.
- **Vercel**: Import the repo as a Static / Other project (no build step) and deploy alongside the Cloudflare Worker or a Vercel serverless function.
