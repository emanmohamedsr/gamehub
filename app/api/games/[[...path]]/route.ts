import { rawgFetch,RawgError } from "@/lib/rawg";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ path?: string[] }> }
) {
  const { path } = await params;
  const endpoint = path ? `/games/${path.join("/")}` : "/games";
  const query = Object.fromEntries(new URL(request.url).searchParams);

  try {
    return NextResponse.json(await rawgFetch(endpoint, query));
  } catch (e) {
    const status = e instanceof RawgError ? e.status : 500;
    return NextResponse.json({ error: "Failed to fetch data from RAWG" }, { status });
  }
}