// Command-line interface for the content agent.
//
// Examples:
//   node src/cli.js --brief examples/brief-be-inspired.json --all
//   node src/cli.js --brand shoon --type product-description --product "Abbee Brown Suede Trainer"
//   node src/cli.js --brand moda-in-pelle --type promo-email --title "Summer Sale" --offer "Up to 50% off, code 3FOR2"

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const PROJECT_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
import { BRAND_IDS } from './brands.js';
import { CONTENT_TYPE_IDS } from './contentTypes.js';
import { generateDraft, generateSet, hasApiKey } from './generator.js';

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (next === undefined || next.startsWith('--')) {
        args[key] = true;
      } else {
        args[key] = next;
        i++;
      }
    }
  }
  return args;
}

function loadBrief(args) {
  if (args.brief) {
    const raw = readFileSync(args.brief, 'utf8');
    return JSON.parse(raw);
  }
  // Build a brief from inline flags.
  const brief = {};
  for (const k of ['title', 'product', 'season', 'audience', 'goal', 'offer', 'notes']) {
    if (typeof args[k] === 'string') brief[k] = args[k];
  }
  if (typeof args.keyPoints === 'string') {
    brief.keyPoints = args.keyPoints.split('|').map((s) => s.trim()).filter(Boolean);
  }
  return brief;
}

function divider(label) {
  return `\n${'='.repeat(72)}\n${label}\n${'='.repeat(72)}\n`;
}

function slug(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function printHelp() {
  console.log(`Moda in Pelle / Shoon — Content Production Agent

Usage:
  node src/cli.js [options]

Options:
  --brief <file.json>   Load a brief from a JSON file (see examples/).
  --brand <id>          ${BRAND_IDS.join(' | ')}   (default: moda-in-pelle)
  --type <id>           ${CONTENT_TYPE_IDS.join(' | ')}
  --all                 Generate all three formats for the brand.
  --both-brands         Also generate the same set for the other brand (to compare voice).
  --save                Write drafts to ./output as .md files.
  --title / --product / --season / --goal / --offer / --notes / --audience
                        Inline brief fields (used when --brief is omitted).
  --keyPoints "a|b|c"   Pipe-separated key points.
  --help                Show this help.

Mode: ${hasApiKey() ? 'LIVE (Anthropic API)' : 'MOCK (no ANTHROPIC_API_KEY set — using offline on-brand drafts)'}
`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) return printHelp();

  const brief = loadBrief(args);
  const brand = (typeof args.brand === 'string' && args.brand) || brief.brand || 'moda-in-pelle';

  const outputs = [];

  async function runForBrand(brandId) {
    if (args.all || (!args.type && !brief.type)) {
      const set = await generateSet({ brand: brandId, brief });
      outputs.push(...set);
    } else {
      const type = (typeof args.type === 'string' && args.type) || brief.type;
      outputs.push(await generateDraft({ brand: brandId, contentType: type, brief }));
    }
  }

  await runForBrand(brand);
  if (args['both-brands']) {
    const other = BRAND_IDS.find((b) => b !== brand);
    if (other) await runForBrand(other);
  }

  const mode = hasApiKey() ? 'LIVE (Anthropic API)' : 'MOCK (offline drafts — set ANTHROPIC_API_KEY for live generation)';
  console.log(`\nContent Production Agent · mode: ${mode}`);

  for (const d of outputs) {
    console.log(divider(`${d.brandLabel} — ${d.contentTypeLabel}`));
    console.log(d.text);
  }

  if (args.save) {
    const dir = join(PROJECT_ROOT, 'output');
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    for (const d of outputs) {
      const fname = `${slug(d.brand)}__${slug(d.contentType)}.md`;
      writeFileSync(join(dir, fname), d.text, 'utf8');
    }
    console.log(`\nSaved ${outputs.length} draft(s) to ./output`);
  }
}

main().catch((err) => {
  console.error('\nError:', err.message);
  process.exit(1);
});
