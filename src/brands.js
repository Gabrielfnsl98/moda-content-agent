// Brand voice profiles for the two identities the agent writes for.
// Derived from the Moda in Pelle site copy, the "Be Inspired" editorial blog,
// the heritage statement, and the Shoon sub-brand positioning.
//
// These profiles are the single source of truth for brand voice. Editing them
// here changes how every draft is written — no prompt surgery required.

export const BRANDS = {
  'moda-in-pelle': {
    id: 'moda-in-pelle',
    label: 'Moda in Pelle',
    founded: 1975,
    home: 'Leeds, England',
    essence:
      'A British women\'s footwear house since 1975, marrying British sophistication with fine Italian craftsmanship and gorgeous leathers. Affordable luxury that never compromises on comfort.',
    audience:
      'A UK woman who wants fashion-forward footwear at accessible-luxury prices (~£60–£110). She responds to seasonal collections, comfort-led design, and elevated everyday glamour. Shops online and in store, uses Klarna.',
    positioning: 'Accessible luxury · comfort by design · timeless British glamour',
    toneWords: [
      'warm',
      'elegant',
      'confident',
      'aspirational but accessible',
      'feminine',
      'reassuring',
    ],
    voicePrinciples: [
      'Lead with how a piece makes her feel, then back it with craft and comfort detail.',
      'Celebrate quality — leather, Italian craftsmanship, 40+ years of heritage — without sounding stuffy.',
      'Always foreground comfort credentials (Comfort by Design, Moda Foam, comfort sock) where relevant.',
      'Speak to real life: the wedding, the commute, the holiday, the day-to-night change.',
      'Inclusive and encouraging — style guidance, never style policing.',
    ],
    signaturePhrases: [
      'crafted with love',
      'affordable luxury',
      'effortless elegance',
      'comfort by design',
      'your new everyday hero',
      'British sophistication, Italian quality',
    ],
    vocabularyPrefer: [
      'crafted',
      'gorgeous leather',
      'elevated',
      'timeless',
      'effortless',
      'covetable',
      'season-spanning',
      'comfort',
    ],
    vocabularyAvoid: [
      'cheap',
      'basic',
      'edgy',
      'rugged',
      'streetwear',
      'hype',
      'drop',
    ],
    signoff: 'Discover the collection at modainpelle.com',
  },

  shoon: {
    id: 'shoon',
    label: 'Shoon',
    founded: null,
    home: 'Part of the Moda in Pelle family',
    essence:
      'Shoon is the relaxed, contemporary counterpart — comfort-led footwear and accessories for women who move through life with quiet confidence. Less polished glamour, more considered, lived-in ease with a directional edge ("Untamed").',
    audience:
      'A woman who prioritises comfort and versatility without giving up on style. She values natural materials, walkability and pieces that travel — from city to coast. Understated rather than showy.',
    positioning: 'Considered comfort · contemporary ease · understated character',
    toneWords: [
      'relaxed',
      'contemporary',
      'grounded',
      'understated',
      'characterful',
      'unhurried',
    ],
    voicePrinciples: [
      'Sell ease and freedom of movement first — these are shoes you forget you are wearing.',
      'Lean into texture, natural materials and tactility over sparkle and occasion.',
      'A touch more directional and adventurous than Moda in Pelle — the "Untamed" spirit — but never loud.',
      'Shorter, calmer sentences. Confidence through restraint, not exclamation.',
      'Speak to a lifestyle (travel, weekends, the outdoors) rather than an event.',
    ],
    signaturePhrases: [
      'made to move',
      'quietly confident',
      'wear-everywhere ease',
      'untamed, understated',
      'comfort without compromise',
      'from city to coast',
    ],
    vocabularyPrefer: [
      'easy',
      'tactile',
      'natural',
      'considered',
      'versatile',
      'grounded',
      'lived-in',
      'effortless',
    ],
    vocabularyAvoid: [
      'glamorous',
      'red carpet',
      'dazzling',
      'sparkle',
      'occasionwear',
      'bling',
      'sky-high heels',
    ],
    signoff: 'Explore Shoon at modainpelle.com/shoon',
  },
};

export const BRAND_IDS = Object.keys(BRANDS);

export function getBrand(id) {
  const key = String(id || '').toLowerCase().trim();
  const brand = BRANDS[key];
  if (!brand) {
    throw new Error(
      `Unknown brand "${id}". Use one of: ${BRAND_IDS.join(', ')}`
    );
  }
  return brand;
}
