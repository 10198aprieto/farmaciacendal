import { createServerFn } from "@tanstack/react-start";
import { queryOptions } from "@tanstack/react-query";
import { fetchPlace } from "./google.server";

export const getGoogleReviews = createServerFn({ method: "GET" }).handler(() => fetchPlace());

export const reviewsQuery = queryOptions({
  queryKey: ["google-reviews"],
  queryFn: () => getGoogleReviews(),
  staleTime: 1000 * 60 * 30,
});
