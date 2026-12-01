import { MongoClient, ServerApiVersion, type Db } from "mongodb";

const dbName = process.env.DB_NAME || "kindora_db";

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
  var _mongoClient: MongoClient | undefined;
}

function requireUri(): string {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not defined");
  }
  return uri;
}

function getClientPromise(): Promise<MongoClient> {
  if (!globalThis._mongoClientPromise) {
    const client = getClient();
    globalThis._mongoClientPromise = client.connect().catch((error) => {
      globalThis._mongoClientPromise = undefined;
      if (globalThis._mongoClient === client) {
        globalThis._mongoClient = undefined;
      }
      throw error;
    });
  }

  return globalThis._mongoClientPromise;
}

/**
 * The single process-wide MongoClient. Constructing a client is cheap and does
 * not open sockets, so this stays synchronous without leaking connections.
 */
function getClient(): MongoClient {
  const uri = requireUri();

  if (!globalThis._mongoClient) {
    globalThis._mongoClient = new MongoClient(uri, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
      maxPoolSize: 10,
      minPoolSize: 0,
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });
  }

  return globalThis._mongoClient;
}

export async function getMongoClient(): Promise<MongoClient> {
  return getClientPromise();
}

export function getMongoDbSync(): { client: MongoClient; db: Db } {
  const client = getClient();
  return { client, db: client.db(dbName) };
}
