// Maps each content format to the (simulated) destination system it would land in.
// In the real build these become connectors (WordPress REST API, Shopify Admin API,
// email platform API). Here they drive the simulated "where it lands" columns so
// Khuram can see the end-to-end flow without any system being touched.

export const DESTINATIONS = {
  'blog-post': {
    id: 'wordpress',
    system: 'WordPress · "Be Inspired"',
    realConnector: 'WordPress REST API → create post as draft',
    lands: 'Posts → Drafts',
    statusLabels: { draft: 'Draft', approved: 'Scheduled' },
    accent: '#21759b',
  },
  'product-description': {
    id: 'shopify',
    system: 'Shopify / Visualsoft · Product',
    realConnector: 'Shopify Admin API (body_html) or CSV import',
    lands: 'Product → Description (unpublished)',
    statusLabels: { draft: 'Draft', approved: 'Ready to sync' },
    accent: '#95bf47',
  },
  'promo-email': {
    id: 'email',
    system: 'Email platform · Campaign',
    realConnector: 'Klaviyo / Dotdigital API → create campaign draft',
    lands: 'Campaigns → Drafts',
    statusLabels: { draft: 'Draft', approved: 'Scheduled' },
    accent: '#ff6900',
  },
};

export function getDestination(contentType) {
  return (
    DESTINATIONS[contentType] || {
      id: 'inbox',
      system: 'Review inbox',
      realConnector: 'Manual',
      lands: 'Drafts',
      statusLabels: { draft: 'Draft', approved: 'Approved' },
      accent: '#6b6b6b',
    }
  );
}
