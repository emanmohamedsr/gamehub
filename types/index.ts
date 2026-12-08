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

export type { TGame, TGameRating, TGameParentPlatform, TGameGenre, TShortScreenshot, TMovie, TGamePublisher, FetchResponse }