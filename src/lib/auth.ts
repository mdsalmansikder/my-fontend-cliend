import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const dbName = process.env.DB_NAME || "kindora_db";

declare global {
  var _betterAuthMongoClient: MongoClient | undefined;
}

function createAuth() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error(
      "MONGODB_URI environment variable is required to initialize Better Auth"
    );
  }

  const authSecret = process.env.BETTER_AUTH_SECRET;
  if (!authSecret) {
    throw new Error(
      "BETTER_AUTH_SECRET environment variable is required to initialize Better Auth"
    );
  }

  const client =
    globalThis._betterAuthMongoClient ?? new MongoClient(mongoUri);
  if (process.env.NODE_ENV !== "production") {
    globalThis._betterAuthMongoClient = client;
  }

  const db = client.db(dbName);
  const googleClientId = process.env.GOOGLE_CLIENT_ID;
  const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;

  return betterAuth({
    database: mongodbAdapter(db, {
      client,
    }),
    secret: authSecret,
    baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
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
