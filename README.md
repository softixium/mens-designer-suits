# YOUR BRAND NAME — Luxury Men's Designer Suits E-Commerce Demo

A reusable, frontend-only luxury menswear e-commerce and store administration demonstration built by **Softixium** for prospective menswear and tailoring clients.

## Demo Architecture & Scope

- **Frontend-Only Persistence**: All storefront edits, catalog additions, stock adjustments, client inquiries, and demo orders are persisted locally in the browser using `localStorage`. No backend server, database, or external payment processor is connected.
- **Live Sync Between Admin & Storefront**: Any changes made inside the Admin Portal (product pricing, uploaded images, stock quantities, collections, or brand copy) immediately reflect on the public storefront and survive page refreshes.
- **Browser-Based Image Upload & Preview**: Upload local garment images directly in the Admin Product Editor; images are resized in-browser via HTML5 Canvas and stored temporarily in `localStorage`.
- **Reset Demo Data**: Restore the initial Softixium menswear catalog at any time from **Admin Portal → Site Content & Settings → Reset Demo Data**.

## Demo Admin Portal Credentials

> **Security Note**: Admin authentication is a demonstration-only gate intended solely for showcasing store management workflows during client walkthroughs. Credentials are never displayed publicly on the storefront.

- **Default Demo Username**: `admin`
- **Default Demo Password**: `admin123`

### Customizing Credentials

1. **Via Environment Variables** (optional before build): Set `VITE_ADMIN_EMAIL` and `VITE_ADMIN_PASSWORD` in `.env.local`.
2. **Live Inside Admin Portal**: Once signed in, navigate to **Site Content & Settings** to update the demo admin username/password or customize the brand name (`YOUR BRAND NAME`) live for a client presentation.

## Running Locally

```bash
npm install
npm run dev
```

Run pure logic unit tests:

```bash
npx --yes tsx --test src/utils/storeLogic.test.ts
```
