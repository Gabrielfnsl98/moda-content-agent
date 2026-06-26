// The three content formats the agent drafts. Each defines the structure the
// model must follow and the editorial intent, so output is consistent and
// review-ready rather than free-form.

export const CONTENT_TYPES = {
  'blog-post': {
    id: 'blog-post',
    label: 'Editorial blog post ("Be Inspired")',
    intent:
      'A styling-led editorial for the Be Inspired blog. Helpful, inspiring, SEO-aware. Drives readers toward product without hard selling.',
    structure: [
      'An SEO-friendly H1 title (mirror the style of "How to Style Brown Boots: The Ultimate Guide to Effortless Elegance").',
      'A 2–3 sentence intro that hooks the reader and sets the seasonal/styling context.',
      '3–5 styling sections, each with a short H2 and 2–3 sentences of practical, evocative advice.',
      'A short closing paragraph with a gentle call to action.',
      'A suggested meta description (max 155 characters) on its own final line, prefixed "Meta: ".',
    ],
    lengthHint: '450–650 words',
  },

  'promo-email': {
    id: 'promo-email',
    label: 'Promotional email (sale / campaign)',
    intent:
      'A campaign email for a sale or seasonal event. Punchy, scannable, conversion-focused while staying on brand. Must respect any promo codes, dates and discount levels in the brief.',
    structure: [
      'A subject line (under ~50 characters) and a preheader (under ~90 characters), each clearly labelled.',
      'A short headline.',
      'A 2–3 sentence opening that frames the offer with brand warmth.',
      '2–4 scannable benefit/urgency bullets (include the offer terms exactly as briefed).',
      'A single clear primary call to action (button text).',
      'A one-line sign-off / fine-print reminder (e.g. code, end date, exclusions) if provided in the brief.',
    ],
    lengthHint: '120–220 words',
  },

  'product-description': {
    id: 'product-description',
    label: 'Product description (PDP)',
    intent:
      'An e-commerce product description for a single style. Sensory and benefit-led, accurate to the briefed details, optimised for both shoppers and search.',
    structure: [
      'A one-line hook headline.',
      'A 2–3 sentence lead paragraph selling the feeling and the occasion.',
      'A bulleted "Why you\'ll love it" list of 3–5 concrete features/benefits (materials, comfort tech, heel height, versatility — only those given or safely implied by the brief).',
      'A short styling suggestion line.',
      'A suggested meta description (max 155 characters) on its own final line, prefixed "Meta: ".',
    ],
    lengthHint: '90–160 words',
  },
};

export const CONTENT_TYPE_IDS = Object.keys(CONTENT_TYPES);

export function getContentType(id) {
  const key = String(id || '').toLowerCase().trim();
  const type = CONTENT_TYPES[key];
  if (!type) {
    throw new Error(
      `Unknown content type "${id}". Use one of: ${CONTENT_TYPE_IDS.join(', ')}`
    );
  }
  return type;
}
