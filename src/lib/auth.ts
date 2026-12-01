import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { getMongoDbSync } from "./mongodb";

function normalizeOrigin(value?: string | null): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    return new URL(withProtocol).origin;
  } catch {
    return null;
  }
}

function resolveBaseURL(): string {
  return (
    normalizeOrigin(process.env.BETTER_AUTH_URL) ||
    normalizeOrigin(process.env.NEXT_PUBLIC_APP_URL) ||
    normalizeOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
    normalizeOrigin(process.env.VERCEL_URL) ||
    "http://localhost:3000"
  );
}

function resolveTrustedOrigins(baseURL: string): string[] {
  const origins = new Set<string>([baseURL]);
  const candidates = [
    process.env.BETTER_AUTH_URL,
    process.env.NEXT_PUBLIC_APP_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
    ...(process.env.TRUSTED_ORIGINS?.split(",") ?? []),
  ];

  if (process.env.NODE_ENV !== "production") {
    candidates.push("http://localhost:3000", "http://127.0.0.1:3000");
  }

  for (const candidate of candidates) {
    const origin = normalizeOrigin(candidate);
    if (origin) origins.add(origin);
  }

  return Array.from(origins);
}

function createAuth() {
  if (!process.env.MONGODB_URI?.trim()) {
    throw new Error(
      "MONGODB_URI environment variable is required to initialize Better Auth"
    );
  }

  const authSecret = process.env.BETTER_AUTH_SECRET?.trim();
  if (!authSecret) {
    throw new Error(
      "BETTER_AUTH_SECRET environment variable is required to initialize Better Auth"
    );
  }

  const { client, db } = getMongoDbSync();
  const baseURL = resolveBaseURL();
  const trustedOrigins = resolveTrustedOrigins(baseURL);
  const googleClientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();

  return betterAuth({
    appName: "Kindora",
    database: mongodbAdapter(db, {
      client,
      transaction: false,
    }),
    secret: authSecret,
    baseURL,
    trustedOrigins,
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: false,
    },
    ...(googleClientId && googleClientSecret
      ? {
          socialProviders: {
            google: {
              clientId: googleClientId,
              clientSecret: googleClientSecret,
            },
          },
        }
      : {}),
    session: {
      expiresIn: 60 * 60 * 24 * 7, // 7 days
      updateAge: 60 * 60 * 24, // 1 day
    },
    user: {
      additionalFields: {
        image: {
          type: "string",
          required: false,
        },
      },
    },
  });
}

let authInstance: ReturnType<typeof createAuth> | undefined;

export function getAuth() {
  if (!authInstance) {
    authInstance = createAuth();
  }

  return authInstance;
}

export type Session = ReturnType<typeof createAuth>["$Infer"]["Session"];
