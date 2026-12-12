import { isSafe } from "@/features/games/utils/safe";
import { rawgFetch,RawgError } from "@/lib/rawg";
import { ALLOWED_PARAMETERS, AllowedParameter ,FetchResponse, TGame } from "@/types";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const query = Object.fromEntries(
    [...new URL(request.url).searchParams].filter(([key]) => ALLOWED_PARAMETERS.includes(key as AllowedParameter))
  );
  if (query.page_size) query.page_size = String(Math.min(Number(query.page_size) || 10, 10));
  
  try {
    const data = await rawgFetch<FetchResponse<TGame>>("/games", {
      ...query,
      metacritic: "1,100",
    })
    return NextResponse.json({ ...data, results: data.results.filter(isSafe) });
  } catch (e) {
    const status = e instanceof RawgError ? e.status : 500;
    return NextResponse.json({ error: "Failed to fetch data from RAWG" }, { status });
  }
}