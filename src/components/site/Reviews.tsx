import { useSuspenseQuery } from "@tanstack/react-query";
import { reviewsQuery } from "@/lib/google.functions";
import { Reveal } from "./Reveal";
import { Stars } from "./Stars";

export function Reviews() {
  const { data } = useSuspenseQuery(reviewsQuery);
  if (data.error || data.reviews.length === 0) return null;
  return (
    <section className="bg-sage-soft py-24">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Opiniones en Google
              </p>
              <h2 className="mt-3 text-4xl md:text-5xl">Lo que dicen nuestros pacientes</h2>
            </div>
            {data?.rating != null && (
              <div className="flex items-center gap-4 rounded-2xl bg-card px-6 py-4 shadow-soft">
                <span className="font-display text-4xl text-primary">{data.rating.toFixed(1)}</span>
                <div>
                  <Stars n={data.rating} />
                  <p className="mt-1 text-xs text-muted-foreground">
                    {data.total} reseñas en Google
                  </p>
                </div>
              </div>
            )}
          </div>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {(data?.reviews ?? []).map((r, i) => (
            <Reveal key={r.author + i} delay={i * 80}>
              <figure className="flex h-full flex-col rounded-3xl bg-card p-7 transition-shadow hover:shadow-soft">
                <Stars n={r.rating} />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground/85 line-clamp-6">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  {r.photo && (
                    <img
                      src={r.photo}
                      alt=""
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-10 w-10 rounded-full"
                    />
                  )}
                  <div className="min-w-0">
                    {r.authorUrl ? (
                      <a
                        href={r.authorUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="block truncate text-sm font-semibold hover:text-primary"
                      >
                        {r.author}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold">{r.author}</p>
                    )}
                    <p className="text-xs text-muted-foreground">{r.when}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        {data?.mapsUrl && (
          <a
            href={data.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-block text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            Ver todas las reseñas en Google →
          </a>
        )}
      </div>
    </section>
  );
}
