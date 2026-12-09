import { isSafe } from "@/features/games/utils/safe";
import { rawgFetch,RawgError } from "@/lib/rawg";
import { AllowedParameter ,ALLOWED_PARAMETERS, FetchResponse, TGame } from "@/types";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const query = Object.fromEntries(
    [...new URL(request.url).searchParams].filter(([key]) => ALLOWED_PARAMETERS.includes(key as AllowedParameter))
  );
 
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