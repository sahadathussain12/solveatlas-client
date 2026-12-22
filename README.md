# SolveAtlas Client

Real Problems. Verified Solutions. Better World.

SolveAtlas is a global problem-solving platform: people share real problems, the AI assistant gives a first reply, and people give solutions. English + Bangla (বাংলা) language toggle included.

## Tech
- Next.js (App Router) + TypeScript
- React, Tailwind CSS, React Icons
- Better Auth client

## Run locally
```bash
git clone https://github.com/sahadathussain12/solveatlas-client.git
cd solveatlas-client
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000

## Environment variables
Copy `.env.example` to `.env.local` and set your own values. Never commit `.env.local`.

- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_BETTER_AUTH_URL`

## Server
Backend repo: https://github.com/sahadathussain12/solveatlas-server

Built by Sahadat Hussain — https://protfulliyo.vercel.app

## Deploy on Vercel (after the server)
1. Vercel > Add New > Project > import `solveatlas-client`. Framework: Next.js (auto-detected). Root directory: `./`.
2. Settings > Environment Variables — set both to the deployed server URL (no trailing slash):
   `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_BETTER_AUTH_URL`.
3. Deploy. Then go back to the server project: set `CLIENT_URL` to this client URL and redeploy the server.
4. Google Cloud: add this client URL as a JavaScript origin.
