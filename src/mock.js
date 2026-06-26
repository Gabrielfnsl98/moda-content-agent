// Offline, deterministic draft generator. Produces genuinely on-brand copy by
// pulling from each brand's voice profile, so the prototype can be demonstrated
// (and the brand differentiation seen) without an API key. When ANTHROPIC_API_KEY
// is set, generator.js uses the real model instead and this is bypassed.

function pick(arr, i) {
  return arr[i % arr.length];
}

function titleCase(s) {
  return String(s || '')
    .split(' ')
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
    .join(' ');
}

function subject(brief, fallback) {
  return brief.title || brief.product || fallback;
}

function blogPost(brand, brief) {
  const isShoon = brand.id === 'shoon';
  const topic = subject(brief, 'This Season\'s Edit');
  const season = brief.season ? ` for ${brief.season}` : '';
  const points =
    Array.isArray(brief.keyPoints) && brief.keyPoints.length
      ? brief.keyPoints
      : ['Find your silhouette', 'Build around neutrals', 'Add one statement piece'];

  const title = isShoon
    ? `${titleCase(topic)}: An Easy Edit Made to Move`
    : `How to Style ${titleCase(topic)}: The Guide to Effortless Elegance`;

  const intro = isShoon
    ? `Some pieces just slip into your life. ${titleCase(topic)}${season} is one of them — quietly confident, endlessly wearable, made for the days that take you from city to coast. Here is how we would style it.`
    : `There is something truly covetable about ${topic.toLowerCase()}${season}. Crafted with love and designed for real life, this is the kind of piece that earns its place in your wardrobe season after season. Here is how to wear it with effortless elegance.`;

  const modaOpeners = [
    'Start here.',
    'Then build outward.',
    'Don\'t overthink it.',
    'Trust the detail.',
    'Finish with confidence.',
  ];
  const shoonOpeners = [
    'Keep it grounded.',
    'Let texture lead.',
    'Stay easy.',
    'Move freely.',
    'Wear it your way.',
  ];
  const sections = points
    .slice(0, 5)
    .map((p, i) => {
      const body = isShoon
        ? `${pick(shoonOpeners, i)} ${titleCase(p)} works because it never tries too hard — natural texture, easy lines, comfort you forget you are wearing.`
        : `${pick(modaOpeners, i)} ${titleCase(p)} pairs beautifully with pieces you already love — let the ${pick(brand.vocabularyPrefer, i)} detail and that ${pick(brand.signaturePhrases, i)} feel do the talking.`;
      return `## ${titleCase(p)}\n${body}`;
    })
    .join('\n\n');

  const close = isShoon
    ? `Considered comfort, contemporary ease. ${brand.signoff}.`
    : `Ready to make it yours? ${brand.signoff}.`;

  const meta = isShoon
    ? `Meta: ${titleCase(topic)} styling ideas from Shoon — easy, tactile, made to move. Explore the edit.`
    : `Meta: How to style ${topic.toLowerCase()} with effortless elegance. Affordable luxury, crafted with love by Moda in Pelle.`;

  return `# ${title}\n\n${intro}\n\n${sections}\n\n${close}\n\n${meta.slice(0, 165)}`;
}

function promoEmail(brand, brief) {
  const isShoon = brand.id === 'shoon';
  const event = subject(brief, 'The Seasonal Event');
  const offer = brief.offer || null;
  const points =
    Array.isArray(brief.keyPoints) && brief.keyPoints.length
      ? brief.keyPoints
      : ['New-season styles', 'Comfort-led design', 'Limited time only'];

  const subjectLine = isShoon
    ? `Made to move${offer ? ' — now on' : ''}`
    : `${titleCase(event)} is here ✨`;
  const preheader = isShoon
    ? 'Easy, tactile, wear-everywhere styles — for a little less.'
    : 'Affordable luxury, crafted with love — don\'t miss it.';

  const headline = isShoon ? titleCase(event) : `${titleCase(event)}`;
  const opening = isShoon
    ? `Quietly confident styles, ready when you are. ${titleCase(event)} brings comfort-led pieces that go everywhere — without the fuss.`
    : `Elegance shouldn't wait. ${titleCase(event)} brings together our most covetable, comfort-led styles — the everyday heroes you'll reach for again and again.`;

  const bullets = points
    .slice(0, 4)
    .map((p) => `• ${titleCase(p)}`)
    .join('\n');

  const cta = isShoon ? 'Shop Shoon' : 'Shop the Event';
  const finePrint = offer
    ? `${offer}`
    : 'While stocks last. Selected lines.';

  return [
    `Subject: ${subjectLine}`,
    `Preheader: ${preheader}`,
    '',
    `## ${headline}`,
    opening,
    '',
    bullets,
    '',
    `[ ${cta} ]`,
    '',
    finePrint,
  ].join('\n');
}

function productDescription(brand, brief) {
  const isShoon = brand.id === 'shoon';
  const name = subject(brief, 'The Style');
  const points =
    Array.isArray(brief.keyPoints) && brief.keyPoints.length
      ? brief.keyPoints
      : isShoon
        ? ['Soft natural upper', 'Cushioned, walkable sole', 'Pairs with everything']
        : ['Gorgeous leather upper', 'Comfort by Design cushioning', 'Elegant, season-spanning shape'];

  const headline = isShoon
    ? `${titleCase(name)} — wear-everywhere ease`
    : `${titleCase(name)} — effortless, elevated, yours`;

  const lead = isShoon
    ? `Meet ${titleCase(name)}: relaxed, tactile and made to move. The kind of style you slip on without a second thought and wear from morning to last light.`
    : `Say hello to ${titleCase(name)}, your new everyday hero. Crafted with love and finished in gorgeous leather, it brings British sophistication and Italian quality to every step — with comfort built in.`;

  const bullets = points
    .slice(0, 5)
    .map((p) => `• ${titleCase(p)}`)
    .join('\n');

  const styling = isShoon
    ? 'Style it: denim, knitwear and a weekend bag.'
    : 'Style it: tailored trousers by day, a slip dress by night.';

  const meta = isShoon
    ? `Meta: ${titleCase(name)} from Shoon — comfortable, versatile, made to move. Shop now.`
    : `Meta: ${titleCase(name)} by Moda in Pelle — affordable luxury in gorgeous leather, with comfort by design.`;

  return [
    `# ${headline}`,
    '',
    lead,
    '',
    "Why you'll love it:",
    bullets,
    '',
    styling,
    '',
    meta.slice(0, 165),
  ].join('\n');
}

export function mockDraft(brand, contentType, brief) {
  switch (contentType.id) {
    case 'blog-post':
      return blogPost(brand, brief);
    case 'promo-email':
      return promoEmail(brand, brief);
    case 'product-description':
      return productDescription(brand, brief);
    default:
      return blogPost(brand, brief);
  }
}
