// pages/api/test-mongo.ts
import type { NextApiRequest, NextApiResponse } from "next";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI as string; // we'll store the connection string in .env.local
let client: MongoClient;

async function connectToDatabase() {
  if (!client) {
    client = new MongoClient(uri);
    await client.connect();
  }
  return client.db("quiet_hours"); // you can name this database anything
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const db = await connectToDatabase();
    const testCollection = db.collection("test");
    await testCollection.insertOne({ message: "Hello from Next.js + MongoDB!" });

    res.status(200).json({ success: true, message: "Connected to MongoDB 🎉" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "MongoDB connection failed" });
  }
}
