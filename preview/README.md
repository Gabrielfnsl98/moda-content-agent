# Content Studio — static preview

A **fully client-side** preview of the content production agent for Moda in Pelle
& Shoon. No backend, no API key, no build step. Everything (brand voices, draft
generation, the simulated destinations and the approval flow) runs in the browser.

Built to share with the founder so they can *explore* the idea, not as the
production system.

## View it

- **Locally:** just double-click `index.html` — it works straight from `file://`.
- **Deploy to Vercel:**
  ```bash
  npm i -g vercel        # if you don't have it
  cd preview
  vercel                 # follow prompts → gives you a public URL
  vercel --prod          # promote to production URL
  ```
  Or drag-and-drop this `preview/` folder onto https://vercel.com/new (no CLI needed).
  It's a static site — Vercel serves it as-is.

## What the preview shows

1. A **content calendar** of planned posts across both brands.
2. Click **Generate draft** (or **Generate week**) → the agent drafts in the correct
   brand voice.
3. Drafts **land in simulated destinations** — "Be Inspired" (WordPress), Product
   page (Shopify/Visualsoft), Email campaign — each labelled with the real connector
   it would use.
4. **Edit, copy and Approve** each draft (draft → scheduled), showing the
   human-in-the-loop review.
5. **+ New brief** lets you type your own brief and watch the two voices differ.

## Note on the drafts

The preview generates drafts **offline** from each brand's voice profile, so it works
anywhere with zero cost. The full build (in the parent folder) swaps this for a real
AI model trained on each brand's approved copy — same flow, richer writing.
