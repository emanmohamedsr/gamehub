import "server-only";

export class RawgError extends Error {
  constructor(public status: number) {
    super(`RAWG request failed with status ${status}`);
  }
}

export async function rawgFetch<T>(
  endpoint: string,
  params: Record<string, string> = {},
  revalidate = 3600
): Promise<T> {
  const url = new URL(`${process.env.RAWG_BASE_URL}${endpoint}`);
  Object.entries({ ...params, key: process.env.RAWG_API_KEY! }).forEach(
    ([k, v]) => url.searchParams.set(k, v)
  );

  const res = await fetch(url, { next: { revalidate } });
  if (!res.ok) throw new RawgError(res.status);
  return res.json();
}