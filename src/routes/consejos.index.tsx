import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { contentQuery } from "@/lib/content.functions";
import { pageHead } from "@/lib/seo";
import { articleImage } from "@/lib/article-images";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/consejos/")({
  head: () =>
    pageHead(
      "Consejos de salud | Farmacia Cendal",
      "Consejos de salud, cuidado de la piel, protección solar, salud infantil y bienestar de Farmacia Cendal.",
    ),
  component: Page,
});

function Page() {
  const { articles } = useSuspenseQuery(contentQuery).data;
  return (
    <>
      <PageHero eyebrow="Consejos de salud" title="Pequeños consejos para cuidarte cada día" />
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-soft">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={articleImage(a.image_url, i)}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                    {a.category}
                  </p>
                  <h2 className="mt-3 text-2xl leading-snug">{a.title}</h2>
                  <p className="mt-3 flex-1 text-sm text-muted-foreground">{a.excerpt}</p>
                  <Link
                    to="/consejos/$slug"
                    params={{ slug: a.slug }}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                  >
                    Leer más{" "}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
