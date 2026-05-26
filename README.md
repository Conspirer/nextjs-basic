# Items CRUD Dashboard

This Next.js app demonstrates a full CRUD flow with React Query, Redux Toolkit, debounced search, optimistic updates, and polling.

## Features

- GET, POST, and PUT routes on Beeceptor
- DELETE handled by the local Next.js mock API fallback
- React Query data fetching with loading and error states
- Optimistic updates for create, update, and delete
- Automatic refetch after mutations
- Polling with `refetchInterval`
- Redux-managed search term for client-side state
- 400ms debounced search passed into the query key and API request
- Lazy-loaded item form and delete confirmation modal

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the app:

```bash
npm run dev
```

3. Open `http://localhost:3000`

## Mock API

The app uses a hybrid mock setup because the Beeceptor free tier only allows three rules.

- Beeceptor base endpoint: `https://shrey.free.beeceptor.com`
- Beeceptor routes: `GET /items`, `POST /items`, `PUT /items/:id`
- Local fallback route: `DELETE /api/items/:id`
- Search endpoint example on the local API: `http://localhost:3000/api/items?search=desk`

If you want to point the client to Beeceptor for reads and writes, set `NEXT_PUBLIC_API_BASE_URL` to `https://shrey.free.beeceptor.com`. The DELETE action remains on the local Next.js route handler unless you move to a paid Beeceptor plan or another mock service.

## Environment

Copy `.sample.env` to `.env.local` if you want to override the API base URL.

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
```

## Scripts

- `npm run dev` - development server
- `npm run build` - production build
- `npm start` - start the production build

## Folder Notes

- `src/api/items.js` contains the client API functions
- `src/constants/items.js` contains shared constants
- `src/store/slices/searchSlice.js` stores the debounced search term source
- `src/components/items/` contains the dashboard UI