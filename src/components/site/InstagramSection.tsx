import { Instagram } from "lucide-react";
import { instagramPosts, site } from "@/lib/site";
import { Reveal } from "./Reveal";

function embedUrl(url: string) {
  return url.split("?")[0]!.replace(/\/?$/, "/") + "embed";
}

export function InstagramSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal>
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Instagram
              </p>
              <h2 className="mt-3 text-4xl md:text-5xl">Síguenos en {site.instagramHandle}</h2>
              <p className="mt-3 max-w-xl text-muted-foreground">
                Novedades, consejos y el día a día de la farmacia.
              </p>
            </div>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground"
            >
              <Instagram className="h-4 w-4" /> Seguir en Instagram
            </a>
          </div>
        </Reveal>
        {instagramPosts.length > 0 && (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {instagramPosts.map((p) => (
              <iframe
                key={p}
                src={embedUrl(p)}
                title="Publicación de Instagram de Farmacia Cendal"
                loading="lazy"
                className="h-[560px] w-full rounded-3xl border border-border bg-card"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
