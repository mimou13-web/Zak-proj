import { MongoClient } from 'mongodb';

const options = {};

let clientPromise: Promise<MongoClient>;

function getClientPromise(): Promise<MongoClient> {
    if (!process.env.MONGO_URI) {
        throw new Error('Invalid/Missing environment variable: "MONGO_URI"');
    }

    if (clientPromise) {
        return clientPromise;
    }

    const uri = process.env.MONGO_URI;

    if (process.env.NODE_ENV === 'development') {
        // In development mode, use a global variable so that the value
        // is preserved across module reloads caused by HMR (Hot Module Replacement).
        const globalWithMongo = global as typeof globalThis & {
            _mongoClientPromise?: Promise<MongoClient>;
        };

        if (!globalWithMongo._mongoClientPromise) {
            const client = new MongoClient(uri, options);
            globalWithMongo._mongoClientPromise = client.connect();
        }
        clientPromise = globalWithMongo._mongoClientPromise;
    } else {
        // In production mode, it's best to not use a global variable.
        const client = new MongoClient(uri, options);
        clientPromise = client.connect();
    }

    return clientPromise;
}

// Export the function — connection is only established when an API route calls it,
// NOT during static page generation at build time.
export default getClientPromise;
