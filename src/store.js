// In-memory draft store for the simulated Content Studio. Holds the drafts the
// agent produces and their review status (draft → approved), so the demo can show
// the full human-in-the-loop flow. State resets when the server restarts; that is
// fine for a live demo. (A real build would persist to a DB or the destination tool.)

import { getDestination } from './destinations.js';

let seq = 0;
const drafts = new Map();

function nowIso() {
  return new Date().toISOString();
}

export function addDraft({ calendarId, brand, brandLabel, contentType, contentTypeLabel, mode, model, text, title }) {
  seq += 1;
  const dest = getDestination(contentType);
  const id = `draft-${String(seq).padStart(3, '0')}`;
  const record = {
    id,
    calendarId: calendarId || null,
    brand,
    brandLabel,
    contentType,
    contentTypeLabel,
    title: title || '',
    destination: dest,
    mode,
    model: model || null,
    text,
    status: 'draft',
    createdAt: nowIso(),
    approvedAt: null,
  };
  drafts.set(id, record);
  return record;
}

export function listDrafts() {
  return [...drafts.values()].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export function getDraft(id) {
  return drafts.get(id) || null;
}

export function updateDraftText(id, text) {
  const d = drafts.get(id);
  if (!d) return null;
  d.text = text;
  return d;
}

export function approveDraft(id) {
  const d = drafts.get(id);
  if (!d) return null;
  d.status = 'approved';
  d.approvedAt = nowIso();
  return d;
}

export function reset() {
  drafts.clear();
  seq = 0;
}
