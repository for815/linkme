import { MongoClient, type Collection } from "mongodb";

export interface LinkClickDocument {
  _id: string;
  clicks: number;
  updatedAt: Date;
}

const COLLECTION_NAME = "link_clicks";

declare global {
  // eslint-disable-next-line no-var
  var __mongoClientPromise: Promise<MongoClient> | undefined;
}

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not defined.");
  }

  if (!globalThis.__mongoClientPromise) {
    const client = new MongoClient(uri);
    globalThis.__mongoClientPromise = client.connect().catch((error) => {
      globalThis.__mongoClientPromise = undefined;
      throw error;
    });
  }

  return globalThis.__mongoClientPromise;
}

/**
 * Returns the MongoDB collection storing per-link click counts.
 */
export async function getLinkClicksCollection(): Promise<Collection<LinkClickDocument>> {
  const client = await getClientPromise();
  return client.db().collection<LinkClickDocument>(COLLECTION_NAME);
}
