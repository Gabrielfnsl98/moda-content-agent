# Content Production Agent — Moda in Pelle & Shoon

A content drafting system trained on the editorial voice of **both** Moda in Pelle
and **Shoon**, separately. Give it a short brief, a rough note, or an existing
campaign prompt and it returns a structured **first draft** in the correct brand
voice — a "Be Inspired" blog post, a promotional email, or a product description.
Khuram and the content team review and refine; the agent absorbs the first-draft
stage for both brands.

> Built from the Founder OS brief for khuram Iqbal (modainpelle.com).
> **Picked workflow:** `content-agent` — Content production agent.

---

## Why this exists

Producing content across two distinct brand identities is the operational area
consuming the most personal time each week. This prototype takes one set of rough
notes and produces **three on-brand drafts**, distinguishing brand voice and
handling seasonal context — so the team starts from a polished draft, not a blank page.

Target impact from the brief: **2–4 hrs/week reclaimed, ~3× content output at the
same team size** (£7,000–£13,500/yr in reclaimed time).

---

## Quick start

No API key required to try it — the agent ships with a **demo (mock) mode** that
produces genuinely on-brand offline drafts so you can see the brand differentiation
immediately.

```bash
cd moda-content-agent

# 1. CLI — three drafts from the sample brief
node src/cli.js --brief examples/brief-be-inspired.json --all

# 2. Web UI — paste a brief, pick a brand, generate
node src/server.js     # → http://localhost:3000
```

### Go live (real model)

```bash
npm install                       # installs @anthropic-ai/sdk
export ANTHROPIC_API_KEY=sk-ant-...   # (PowerShell: $env:ANTHROPIC_API_KEY="sk-ant-...")
node src/cli.js --brief examples/brief-summer-sale.json --all
```

When `ANTHROPIC_API_KEY` is set the agent calls the model (default
`claude-sonnet-4-6`, override with `MODA_MODEL`). Otherwise it stays in demo mode.

---

## CLI examples

```bash
# All three formats for one brand from a brief file
node src/cli.js --brief examples/brief-be-inspired.json --all

# A single product description for Shoon, inline
node src/cli.js --brand shoon --type product-description \
  --product "Abbee Brown Suede Trainer" \
  --keyPoints "Soft suede upper|Moda Foam cushioning|Made to move"

# Same brief, BOTH brands — to compare how the voice changes
node src/cli.js --brief examples/brief-summer-sale.json --type promo-email --both-brands

# Save drafts as .md files into ./output
node src/cli.js --brief examples/brief-shoon-product.json --all --save
```

Run `node src/cli.js --help` for all options.

---

## How a brief is shaped

A brief is a small JSON object (or inline flags). All fields are optional:

| Field        | Meaning                                                        |
|--------------|---------------------------------------------------------------|
| `brand`      | `moda-in-pelle` or `shoon`                                     |
| `title`      | Working title / email subject / product name                  |
| `product`    | Specific style name                                           |
| `season`     | e.g. `SS26`                                                   |
| `goal`       | What the piece should achieve                                 |
| `offer`      | Promo terms — **used verbatim**, never invented               |
| `keyPoints`  | Array of points to cover                                       |
| `notes`      | Freeform rough notes / recorded input transcript              |

See `examples/` for ready-made briefs.

---

## How the brand voice works

The two voices live in [`src/brands.js`](src/brands.js) as structured profiles
(essence, audience, tone words, voice principles, signature phrases, preferred and
avoided vocabulary). The three formats live in
[`src/contentTypes.js`](src/contentTypes.js). [`src/prompt.js`](src/prompt.js)
combines a brand + a format + the brief into the instruction set.

To tune the voice, edit the profile — no other changes needed. Guardrails in the
prompt stop the model inventing prices, dates, discounts or promo codes that aren't
in the brief.

```
brief ──▶ prompt.js ──▶ generator.js ──┬─▶ Anthropic API (live)
                                        └─▶ mock.js (demo, offline)
```

---

## Project layout

```
moda-content-agent/
  src/
    brands.js         Brand voice profiles (Moda in Pelle + Shoon)
    contentTypes.js   The three formats and their structure
    prompt.js         Brief → system/user prompt
    generator.js      Engine (live model + mock fallback)
    mock.js           Offline on-brand drafts for demo mode
    cli.js            Command-line interface
    server.js         Zero-dependency web UI server
  public/index.html   Web front-end
  examples/           Sample briefs
```

---

## Suggested next steps (beyond the prototype)

- Fine-tune the voice profiles against a sample of approved past blog posts / emails.
- Add a fourth format: social captions (Instagram / Pinterest).
- Wire `offer`/`season` to live promo configs so campaign copy stays in sync.
- Add a lightweight approval step (draft → edit → approve) with version history.
