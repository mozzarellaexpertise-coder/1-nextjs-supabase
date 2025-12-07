import { NextRequest, NextResponse } from "next/server";
import { supabaseServer } from "../lib/supabaseServerClient";

// GET /api/fruits
export async function GET() {
  const { data, error } = await supabaseServer.from("fruits").select("*");
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

// POST /api/fruits
export async function POST(req: NextRequest) {
  try {
    const { name, userId } = await req.json();

    // Basic validation
    if (!name || !userId) {
      return NextResponse.json({ error: "Name and userId are required" }, { status: 400 });
    }

    // Optional: validate userId here if you have authentication
    // e.g., check req.headers.authorization token

    const { data, error } = await supabaseServer
      .from("fruits")
      .insert({ name })
      .select();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    return NextResponse.json({ fruit: data[0] });
  } catch (err) {
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}
