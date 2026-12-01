import { MongoClient, type Db } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME || "kindora_db";

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
  var _mongoClient: MongoClient | undefined;
}

function requireUri(): string {
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not defined");
  }
  return uri;
}

function getClientPromise(): Promise<MongoClient> {
  requireUri();

  if (!globalThis._mongoClientPromise) {
    globalThis._mongoClientPromise = getClient().connect();
  }

  return globalThis._mongoClientPromise;
}

/**
 * The single process-wide MongoClient. Constructing a client is cheap and does
 * not open sockets, so this stays synchronous without leaking connections.
 */
function getClient(): MongoClient {
  requireUri();

  if (!globalThis._mongoClient) {
    globalThis._mongoClient = new MongoClient(uri!);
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
