# Resume Tailor

Paste your resume + a job description → get a tailored ATS resume, cover letter, and match score in seconds.

Built with React + Vite + Anthropic API.

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Add your Anthropic API key
```bash
cp .env.example .env
```
Open `.env` and replace `your_api_key_here` with your actual key from https://console.anthropic.com

```
VITE_ANTHROPIC_API_KEY=sk-ant-...
```

### 3. Run locally
```bash
npm run dev
```
Visit http://localhost:5173

## Deploy to Vercel

### Option A — Vercel CLI
```bash
npm install -g vercel
vercel
```
When prompted, add `VITE_ANTHROPIC_API_KEY` as an environment variable.

### Option B — Vercel Dashboard
1. Push this repo to GitHub
2. Go to https://vercel.com → New Project → Import your repo
3. In Environment Variables, add `VITE_ANTHROPIC_API_KEY`
4. Deploy

## Project structure

```
src/
  api.js              # Anthropic API calls (score, tailor, cover letter)
  App.jsx             # Main layout and state
  App.module.css
  components/
    ScoreCard.jsx     # Match score with breakdown bars + skill chips
    ScoreCard.module.css
    OutputPanel.jsx   # Tabbed output with copy + download
    OutputPanel.module.css
  index.css           # Global design tokens
  main.jsx
```

## Security note

Your API key is stored in `.env` (gitignored). It is never committed to version control.
For a production multi-user app, move API calls to a backend/serverless function so the key stays server-side.
