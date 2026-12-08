import { NextResponse } from "next/server";
import { RawgError,rawgFetch } from "@/lib/rawg";

export async function GET() {
  try {
    return NextResponse.json(await rawgFetch("/genres"));
  } catch (e) {
    if (e instanceof RawgError) {
      return NextResponse.json({ error: e.message }, { status: e.status });
    }
    return NextResponse.json({ error: "An unexpected error occurred" }, { status: 500 });
  }
}