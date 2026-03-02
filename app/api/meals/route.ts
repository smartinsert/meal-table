import { Redis } from "@upstash/redis";
import { NextResponse } from "next/server";

const MEALS_KEY = "meal_table_data";

// Initialize Upstash Redis client
const redis = (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN)
  ? new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })
  : (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN)
    ? new Redis({
        url: process.env.KV_REST_API_URL,
        token: process.env.KV_REST_API_TOKEN,
      })
    : null;

export async function GET() {
  if (!redis) {
    console.warn("Cloud Storage (Upstash/KV) is not configured. Falling back to local storage.");
    return NextResponse.json([]);
  }

  try {
    const meals = await redis.get(MEALS_KEY);
    return NextResponse.json(meals || []);
  } catch (error) {
    console.error("Cloud GET Error:", error);
    return NextResponse.json({ error: "Failed to fetch meals from cloud" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!redis) {
    console.warn("Cloud Storage (Upstash/KV) is not configured. Data will only be saved locally.");
    return NextResponse.json({ success: true });
  }

  try {
    const meals = await request.json();
    await redis.set(MEALS_KEY, JSON.stringify(meals));
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Cloud POST Error:", error);
    return NextResponse.json({ error: "Failed to save meals to cloud" }, { status: 500 });
  }
}
