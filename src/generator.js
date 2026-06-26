// Core engine: takes a brand id, content type and brief, returns a draft.
// Uses the Anthropic API when ANTHROPIC_API_KEY is set; otherwise falls back to
// a deterministic on-brand mock so the prototype is demonstrable with no key.

import { getBrand } from './brands.js';
import { getContentType } from './contentTypes.js';
import { buildSystemPrompt, buildUserPrompt } from './prompt.js';
import { mockDraft } from './mock.js';

const DEFAULT_MODEL = process.env.MODA_MODEL || 'claude-sonnet-4-6';

export function hasApiKey() {
  return Boolean(process.env.ANTHROPIC_API_KEY);
}

// Generate a single draft. Returns { brand, contentType, text, mode, model }.
export async function generateDraft({ brand, contentType, brief }) {
  const brandProfile = getBrand(brand);
  const typeProfile = getContentType(contentType);

  if (!hasApiKey()) {
    return {
      brand: brandProfile.id,
      brandLabel: brandProfile.label,
      contentType: typeProfile.id,
      contentTypeLabel: typeProfile.label,
      mode: 'mock',
      model: null,
      text: mockDraft(brandProfile, typeProfile, brief),
    };
  }

  // Lazy import so the project runs (in mock mode) even before `npm install`.
  const { default: Anthropic } = await import('@anthropic-ai/sdk');
  const client = new Anthropic();

  const system = buildSystemPrompt(brandProfile, typeProfile);
  const user = buildUserPrompt(brief);

  const response = await client.messages.create({
    model: DEFAULT_MODEL,
    max_tokens: 1500,
    system,
    messages: [{ role: 'user', content: user }],
  });

  const text = response.content
    .filter((block) => block.type === 'text')
    .map((block) => block.text)
    .join('\n')
    .trim();

  return {
    brand: brandProfile.id,
    brandLabel: brandProfile.label,
    contentType: typeProfile.id,
    contentTypeLabel: typeProfile.label,
    mode: 'live',
    model: DEFAULT_MODEL,
    text,
  };
}

// Generate the three signature formats for one brand from a single brief.
export async function generateSet({ brand, brief, types }) {
  const wanted = types && types.length
    ? types
    : ['blog-post', 'promo-email', 'product-description'];
  const drafts = [];
  for (const contentType of wanted) {
    drafts.push(await generateDraft({ brand, contentType, brief }));
  }
  return drafts;
}
