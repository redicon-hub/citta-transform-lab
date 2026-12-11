# Project rules
- Scope mobile-only presentation overrides to the homepage and below the existing medium breakpoint; preserve desktop layout and section order.
- Keep the homepage sections in one DOM tree and reorder them with responsive CSS so anchor destinations remain unique.
- Reference uploaded category photography through CDN asset pointers to keep binary media out of the repository.
- Keep visually curated catalog selections as explicit product URL lists, separate from store categories, so photo-based choices do not depend on category membership or name matching.
- Keep product-configurator options and prices in a typed data module with a pure pricing function and tests, so the page draft mirrors the WooCommerce plugin without coupling UI to price rules.
- Reuse ProductStickyContacts in product summaries and mobile totals so assistance links stay consistent while configuring.
- Build wall-bed subcategory pages at the store's original path by reusing WallBedCatalog with showTabs off, and list each one in LOCAL_SUBCATEGORY_PAGES so the parent page links to it instead of the store, keeping URLs identical for migration.
- Keep the megamenu UI in src/components/atelier-menu.tsx and its categories, needs and icons in src/data/site-categories.ts, so the client's prototype can be matched without touching the shared header.
