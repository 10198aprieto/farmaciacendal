const PLACE_ID = "ChIJgRqQUB1tRw0R50_xkDlBvXo";

export type Review = {
  author: string;
  photo: string | null;
  authorUrl: string | null;
  rating: number;
  text: string;
  when: string;
};
export type PlaceData = {
  rating: number | null;
  total: number;
  mapsUrl: string | null;
  reviews: Review[];
  error?: string;
};

type RawReview = {
  rating?: number;
  relativePublishTimeDescription?: string;
  text?: { text?: string };
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
};

export async function fetchPlace(): Promise<PlaceData> {
  const key = process.env["GOOGLE_API_KEY"];
  if (!key) return { rating: null, total: 0, mapsUrl: null, reviews: [], error: "unavailable" };
  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${PLACE_ID}?languageCode=es`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
      },
    });
    if (!res.ok) {
      console.error("Places error", res.status, await res.text());
      return { rating: null, total: 0, mapsUrl: null, reviews: [], error: "unavailable" };
    }
    const d = (await res.json()) as {
      rating?: number;
      userRatingCount?: number;
      googleMapsUri?: string;
      reviews?: RawReview[];
    };
    return {
      rating: d.rating ?? null,
      total: d.userRatingCount ?? 0,
      mapsUrl: d.googleMapsUri ?? null,
      reviews: (d.reviews ?? [])
        .filter((r) => r.text?.text)
        .map((r) => ({
          author: r.authorAttribution?.displayName ?? "Cliente de Google",
          photo: r.authorAttribution?.photoUri ?? null,
          authorUrl: r.authorAttribution?.uri ?? null,
          rating: r.rating ?? 5,
          text: r.text?.text ?? "",
          when: r.relativePublishTimeDescription ?? "",
        })),
    };
  } catch (e) {
    console.error("Places fetch failed", e);
    return { rating: null, total: 0, mapsUrl: null, reviews: [], error: "unavailable" };
  }
}
