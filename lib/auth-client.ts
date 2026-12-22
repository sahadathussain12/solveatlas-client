// Better Auth client. It talks to the SolveAtlas server, where the
// auth handler lives at /api/auth. Sahadat sets the URL himself in
// .env.local: NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:5000
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:5000",
});

export const { signIn, signUp, signOut, useSession } = authClient;
