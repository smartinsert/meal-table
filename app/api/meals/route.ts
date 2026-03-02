import { kv } from "@vercel/kv";
import { NextResponse } from "next/server";

const MEALS_KEY = "meal_table_data";

// Check if KV environment variables are configured
const isKvConfigured = !!(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);

export async function GET() {
  if (!isKvConfigured) {
    console.warn("Vercel KV is not configured. Falling back to local storage.");
    return NextResponse.json([]);
  }

  try {
    const meals = await kv.get(MEALS_KEY);
    return NextResponse.json(meals || []);
  } catch (error) {
    console.error("KV GET Error:", error);
    return NextResponse.json({ error: "Failed to fetch meals" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!isKvConfigured) {
    console.warn("Vercel KV is not configured. Data will only be saved locally.");
    return NextResponse.json({ success: true });
  }

  try {
    const meals = await request.json();
    await kv.set(MEALS_KEY, meals);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("KV POST Error:", error);
    return NextResponse.json({ error: "Failed to save meals" }, { status: 500 });
  }
}
