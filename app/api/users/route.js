import clientPromise from "@/lib/config/db";
import { NextResponse } from "next/server";

export async function POST(request) {
  const data = await request.json();
  console.log(data);
  const client = await clientPromise;
  const db = client.db("ShoporaDB");
  const users = db.collection("users");

  const userDetails = {
    clerkId: data.clerkId,
    name: data.name,
    email: data.email,
    imageUrl: data.imageUrl,
    updatedAt: new Date(),
  };

  await users.updateOne(userDetails);

  return NextResponse.json({ ok: true });
}
