// Web server for the content agent. Zero extra dependencies (Node built-in http).
//
//   node src/server.js   →   http://localhost:3000        (Content Studio — simulated environment)
//                            http://localhost:3000/simple  (plain single-brief form)
//
// The Studio simulates the end-to-end connected workflow for a demo: a planned
// content calendar feeds briefs to the agent, drafts are generated, and they "land"
// in simulated destinations (Be Inspired / Shopify / Email) for review and approval.
// No real system is touched.

import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { generateDraft, hasApiKey } from './generator.js';
import {
  addDraft,
  listDrafts,
  approveDraft,
  updateDraftText,
  reset,
} from './store.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const PORT = process.env.PORT || 3000;

function send(res, status, body, contentType = 'application/json') {
  res.writeHead(status, { 'Content-Type': contentType });
  res.end(body);
}
function json(res, status, obj) {
  send(res, status, JSON.stringify(obj));
}
function html(res, file) {
  send(res, 200, readFileSync(join(ROOT, 'public', file), 'utf8'), 'text/html; charset=utf-8');
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (c) => {
      data += c;
      if (data.length > 1e6) req.destroy();
    });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}
function loadCalendar() {
  const raw = readFileSync(join(ROOT, 'examples', 'content-calendar.json'), 'utf8');
  return JSON.parse(raw);
}

const server = createServer(async (req, res) => {
  try {
    const url = req.url.split('?')[0];

    if (req.method === 'GET' && (url === '/' || url === '/studio')) return html(res, 'studio.html');
    if (req.method === 'GET' && (url === '/simple' || url === '/index.html')) return html(res, 'index.html');
    if (req.method === 'GET' && url === '/status') return json(res, 200, { mode: hasApiKey() ? 'live' : 'mock' });
    if (req.method === 'GET' && url === '/api/calendar') return json(res, 200, loadCalendar());
    if (req.method === 'GET' && url === '/api/drafts') return json(res, 200, { drafts: listDrafts() });

    if (req.method === 'POST' && url === '/api/generate-from-calendar') {
      const { id } = JSON.parse((await readBody(req)) || '{}');
      const cal = loadCalendar();
      const item = cal.items.find((i) => i.id === id);
      if (!item) return json(res, 404, { error: `Calendar item ${id} not found` });
      const draft = await generateDraft({ brand: item.brand, contentType: item.type, brief: item });
      const record = addDraft({ ...draft, calendarId: item.id, title: item.title });
      return json(res, 200, { mode: draft.mode, draft: record });
    }

    if (req.method === 'POST' && url === '/api/generate') {
      const payload = JSON.parse((await readBody(req)) || '{}');
      const brief = payload.brief || {};
      const brand = payload.brand || 'moda-in-pelle';
      const types = payload.types && payload.types.length ? payload.types : ['blog-post', 'promo-email', 'product-description'];
      const records = [];
      for (const t of types) {
        const draft = await generateDraft({ brand, contentType: t, brief });
        records.push(addDraft({ ...draft, title: brief.title }));
      }
      return json(res, 200, { mode: hasApiKey() ? 'live' : 'mock', drafts: records });
    }

    if (req.method === 'POST' && url === '/api/approve') {
      const { id } = JSON.parse((await readBody(req)) || '{}');
      const d = approveDraft(id);
      if (!d) return json(res, 404, { error: 'Draft not found' });
      return json(res, 200, { draft: d });
    }

    if (req.method === 'POST' && url === '/api/update') {
      const { id, text } = JSON.parse((await readBody(req)) || '{}');
      const d = updateDraftText(id, text);
      if (!d) return json(res, 404, { error: 'Draft not found' });
      return json(res, 200, { draft: d });
    }

    if (req.method === 'POST' && url === '/api/reset') {
      reset();
      return json(res, 200, { ok: true });
    }

    return json(res, 404, { error: 'Not found' });
  } catch (err) {
    return json(res, 500, { error: err.message });
  }
});

server.listen(PORT, () => {
  const mode = hasApiKey() ? 'LIVE (Anthropic API)' : 'MOCK (offline drafts)';
  console.log(`Content Studio running at http://localhost:${PORT}  ·  mode: ${mode}`);
  console.log(`  Studio (demo):  http://localhost:${PORT}/`);
  console.log(`  Simple form:    http://localhost:${PORT}/simple`);
});
