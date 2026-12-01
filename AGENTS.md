# Project rules
- Scope mobile-only presentation overrides to the homepage and below the existing medium breakpoint; preserve desktop layout and section order.
- Keep the homepage sections in one DOM tree and reorder them with responsive CSS so anchor destinations remain unique.
- Reference uploaded category photography through CDN asset pointers to keep binary media out of the repository.
- Keep visually curated catalog selections as explicit product URL lists, separate from store categories, so photo-based choices do not depend on category membership or name matching.
- Keep product-configurator options and prices in a typed data module with a pure pricing function and tests, so the page draft mirrors the WooCommerce plugin without coupling UI to price rules.
- Reuse ProductStickyContacts in product summaries and mobile totals so assistance links stay consistent while configuring.
