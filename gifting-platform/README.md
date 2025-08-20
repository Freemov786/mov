# Corporate Gifting Platform - React + Vite + Firebase

Overview
This project implements a corporate gifting website with role-based portals:
- Admin (Gifting Company) at /admin
- Corporate Company Admin at /corporate
- Employee at /employee

Key capabilities:
- Points-based redemption (no payments)
- Company sub-pages at /company/:slug with branding
- Product catalog, orders, employee invitations (placeholders to be wired to Firestore)

Tech
- React + Vite + TypeScript
- Firebase (Auth, Firestore, Storage)
- Zustand for session state
- Lightweight CSS utilities (Tailwind-like)

Getting Started
1. Install dependencies: `npm install`
2. Run dev server: `npm run dev`
3. Open http://localhost:5173

Configuration
The Firebase config is in `src/firebase.ts`. Replace with your own if needed.