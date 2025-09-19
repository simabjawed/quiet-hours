import type { NextApiRequest, NextApiResponse } from "next";
import clientPromise from "../../lib/mongodb";


export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  try {
    const client = await clientPromise;
    const db = client.db("quiet_hours_db"); // database name
    const blocks = db.collection("study_blocks"); // collection name

    const { userId, startTime, endTime } = req.body;

    if (!userId || !startTime || !endTime) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    await blocks.insertOne({
      userId,
      startTime: new Date(startTime),
      endTime: new Date(endTime),
      createdAt: new Date(),
    });

    return res.status(200).json({ success: true, message: "Block added 🎉" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: "Database error" });
  }
}
