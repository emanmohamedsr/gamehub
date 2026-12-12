type TPlatform = {
    id: number;
    name: string;
    slug: string;
    games_count: number;
    image_background: string;
    image: string | null;
    year_start: number | null;
    year_end: number | null;
}

type TParentPlatform = {
    id: number;
    name: string;
    slug: string;
    platforms: TPlatform[];
}

type TGameRating = {
    "id": number,
    "title": string,
    "count": number,
    "percent": number
}

type TGameParentPlatform = {
    "platform": {
        "id": number,
        "name": string,
        "slug": string,
    }
}

type TGameGenre = {
    "id": number,
    "name": string,
    "slug": string,
    "games_count": number,
    "image_background": string
}

type TShortScreenshot = {
    "id": number,
    "image": string,
}

type TMovie = {
    "id": number,
    "name": string, 
    "preview": string,
    "data": {
        "480": string,
        "max": string
    }
}

type TGamePublisher = {
    "id": number,
    "name": string,
}

    type TGame = {
        "id": number,
        "slug": string,
        "name": string,
        "background_image": string,
        "rating": number,
        "rating_top": number,
        "ratings": TGameRating[],
        "ratings_count": number,
        "metacritic": number,
        esrb_rating?: { id: number; slug: string; name: string } | null,
        "playtime": number,
        "parent_platforms": TGameParentPlatform[],
        "genres": TGameGenre[],
        "short_screenshots": TShortScreenshot[]

        "description_raw"?: string,
        "publishers"?: TGamePublisher[]
    }

type FetchResponse<T> = {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}

export type { TPlatform, TParentPlatform, TGame, TGameRating, TGameParentPlatform, TGameGenre, TShortScreenshot, TMovie, TGamePublisher, FetchResponse }

export const FILTER_KEYS = ["genres", "parent_platforms", "ordering", "search"] as const
export type FilterKey = (typeof FILTER_KEYS)[number]
export type Filters = Partial<Record<FilterKey, string>>

export const ALLOWED_PARAMETERS = [...FILTER_KEYS, "page", "page_size"] as const
export type AllowedParameter = (typeof ALLOWED_PARAMETERS)[number]