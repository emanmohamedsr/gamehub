import { NextResponse } from "next/server";
import { RawgError,rawgFetch } from "@/lib/rawg";

export async function GET() {
  try {
    return NextResponse.json(await rawgFetch("/platforms/lists/parents"));
  } catch (error) {
    if (error instanceof RawgError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: "An unexpected error occurred" }, { status: 500 });
  }
}