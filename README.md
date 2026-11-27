# Northstar — Google Identity + Commerce Demo

Vite + React storefront demonstrating Google Identity Services sign-in, backend ID-token verification, customer mapping, and protected demo checkout.

## Deploy on Vercel
1. Open https://vercel.com/new and import `Chaithanyac155/google-commerce-idp-demo` from GitHub.
2. Framework preset: Vite. Build command: `npm run build`; output directory: `dist`.
3. Add `GOOGLE_CLIENT_ID` with your Google OAuth Web client ID. The supplied public client ID is already configured as a fallback.
4. Deploy, then add the deployed origin (e.g. `https://your-app.vercel.app`) under Google Cloud Console → APIs & Services → Credentials → OAuth 2.0 Client → Authorized JavaScript origins.
5. No Google client secret or redirect URI is required for this GIS button flow.

## Local
`npm install && npm run dev`; authorize `http://localhost:5173` as a JavaScript origin in Google Cloud.

## API flow
- `GET /api/products`: public sample product catalog.
- `POST /api/auth/google`: verifies the GIS ID token with `google-auth-library` and maps the Google `sub` to a demo customer ID.
- `POST /api/cart` and `POST /api/checkout`: protected endpoints; send `Authorization: Bearer <Google ID token>`.

## Demo limitations
Catalog and cart are demo data; checkout is simulated and does not charge a payment method or persist orders. For production, use server-managed secure sessions, CSRF protection, persistent customer/cart/order storage, input validation, rate limiting, monitoring, and a real payment provider. The ID token is stored in sessionStorage only for this demo. Never commit client secrets.
