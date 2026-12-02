import { createServerFn } from "@tanstack/react-start";
import { queryOptions } from "@tanstack/react-query";
import { notFound } from "@tanstack/react-router";
import { z } from "zod";
import { publicClient } from "./content.server";
import { defaultContact, type Contact, type Hours } from "./content";

export const getSiteContent = createServerFn({ method: "GET" }).handler(async () => {
  const sb = publicClient();
  const [settings, services, articles, photos, notices] = await Promise.all([
    sb.from("site_settings").select("key,value"),
    sb.from("services").select("id,icon,title,description").order("position"),
    sb.from("articles").select("id,slug,category,title,excerpt,image_url").order("created_at"),
    sb.from("photos").select("id,url,caption").order("position"),
    sb.from("notices").select("id,title,body").order("created_at", { ascending: false }),
  ]);
  const get = (k: string) => settings.data?.find((s) => s.key === k)?.value;
  return {
    contact: (get("contact") as Contact | undefined) ?? defaultContact,
    hours: (get("hours") as Hours | undefined) ?? [],
    services: services.data ?? [],
    articles: articles.data ?? [],
    photos: photos.data ?? [],
    notices: notices.data ?? [],
  };
});

export const contentQuery = queryOptions({
  queryKey: ["site-content"],
  queryFn: () => getSiteContent(),
  staleTime: 60_000,
});

export const getArticle = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ slug: z.string().max(200) }).parse(d))
  .handler(async ({ data }) => {
    const { data: a } = await publicClient()
      .from("articles")
      .select("slug,category,title,excerpt,body,image_url")
      .eq("slug", data.slug)
      .maybeSingle();
    if (!a) throw notFound();
    return a;
  });

export const articleQuery = (slug: string) =>
  queryOptions({ queryKey: ["article", slug], queryFn: () => getArticle({ data: { slug } }) });
