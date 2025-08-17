# Discord Bot Hosting (Free 24/7 — Practical Setup)

**Arabic guide below.**

This starter lets you host a Discord bot 24/7 on Render Free (as a *worker*) and ship a static landing page on Vercel. Keep only one running service on Render to stay within the free 750 hours/month.

## Quick Start
1) Put your bot code under `bot/`. This repo already includes a minimal slash-commands bot (`/ping`, `/uptime`).
2) Deploy `web/` to Vercel as a static site.
3) Deploy the worker on Render via `render.yaml` (Blueprints) and set environment variables:
   - `TOKEN` — Discord bot token
   - `CLIENT_ID` — Application (bot) client ID
   - Optional: `UPSTASH_REDIS_URL`, `UPSTASH_REDIS_TOKEN`

## Arabic
- شغّل الموقع الثابت من مجلد `web/` على Vercel.
- شغّل عامل البوت على Render باستخدام `render.yaml`، وحط متغيرات البيئة من Dashboard.
- متشوّق تزود أوامر؟ عدّل `bot/src/index.js`.
