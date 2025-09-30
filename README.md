# gappo3-next-starter

Next.js + TypeScript starter used by the gappo3 project.  
Includes Ant Design UI, custom hooks (axios), and a small component structure for dashboards and pages.

---

## Features

- Next.js App Router (server + client components)
- Ant Design UI components
- Custom axios hooks:
  - `useAxiosInstance` — axios instance with auth token handling (redirect on 401)
  - `usePublicAxios` (or `usePublicAxiosInstance`) — axios instance for public endpoints
- Simple theme toggle persisted to `localStorage`
- Reusable dashboard components under `src/components`
- Example pages in `src/app` (including `(header-layout)`, `(blank-layout)` layouts)

---

## Quick start

Requirements: Node 18+ recommended.

Install dependencies (pick one):

```bash
npm install
# or
yarn
# or
pnpm install
```

Run dev server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Build / production:

```bash
npm run build
npm run start
```

---

## Environment

Create a `.env.local` in repo root for local-only environment variables:

- `NEXT_PUBLIC_API_URL` — Base URL for your API (used by axios hooks)

Example `.env.local`:

```
NEXT_PUBLIC_API_URL=https://api.example.com
```