import { useSuspenseQuery } from "@tanstack/react-query";
import { reviewsQuery } from "@/lib/google.functions";
import { Stars } from "./Stars";

const MAX = 130;

function short(text: string) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= MAX) return clean;
  const cut = clean.slice(0, MAX);
  const at = cut.lastIndexOf(" ");
  return `${at > 40 ? cut.slice(0, at) : cut.trim()}…`;
}

export function ReviewBanner() {
  const { data } = useSuspenseQuery(reviewsQuery);
  if (data.error || data.reviews.length === 0) return null;
  const items = data.reviews.filter((r) => r.text.trim()).slice(0, 6);
  if (items.length === 0) return null;

  return (
    <section
      className="review-banner border-y border-border/70 bg-card"
      aria-label="Opiniones en Google"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-5">
        <div className="flex items-center gap-4">
          <span className="font-display text-4xl leading-none text-primary">
            {data.rating?.toFixed(1) ?? "—"}
          </span>
          <div>
            <Stars n={data.rating ?? 0} />
            <p className="mt-1 text-xs text-muted-foreground">{data.total} reseñas en Google</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {data.mapsUrl && (
            <a
              href={data.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 px-5 py-2 text-sm font-semibold text-primary hover:border-primary"
            >
              Ver todas en Google
            </a>
          )}
        </div>
      </div>
      <div className="review-marquee border-t border-border/60 py-4" aria-hidden="true">
        <div className="review-marquee-track">
          {[...items, ...items].map((r, i) => (
            <figure
              key={i}
              className="mr-4 w-[min(86vw,26rem)] shrink-0 rounded-2xl bg-sage-soft px-5 py-4"
            >
              <blockquote className="line-clamp-2 text-sm leading-relaxed text-foreground/85">
                “{short(r.text)}”
              </blockquote>
              <figcaption className="mt-2 flex items-center gap-2 text-xs font-semibold text-primary">
                <span className="truncate">{r.author}</span>
                <Stars n={r.rating} size="sm" />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
