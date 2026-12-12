import { FetchResponse, TParentPlatform } from "@/types";

export async function fetchPlatforms(): Promise<FetchResponse<TParentPlatform>> {
    return await fetch(`/api/platforms`).then((res) => {
        if (!res.ok) throw new Error("Failed to fetch platforms");
        return res.json();
    });
}