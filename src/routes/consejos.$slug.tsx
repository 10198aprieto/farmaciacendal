import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { articleQuery } from "@/lib/content.functions";
import { articleImage } from "@/lib/article-images";

export const Route = createFileRoute("/consejos/$slug")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(articleQuery(params.slug)),
  head: ({ loaderData }) => {
    const t = loaderData
      ? `${loaderData.title} | Farmacia Cendal`
      : "Consejo de salud | Farmacia Cendal";
    const d = loaderData?.excerpt ?? "Consejos de salud de Farmacia Cendal.";
    return {
      meta: [
        { title: t },
        { name: "description", content: d },
        { property: "og:title", content: t },
        { property: "og:description", content: d },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  errorComponent: () => <p className="p-20 text-center">No se pudo cargar el artículo.</p>,
  notFoundComponent: () => (
    <div className="p-20 text-center">
      <p>Artículo no encontrado.</p>
      <Link to="/consejos" className="text-primary underline">
        Ver todos los consejos
      </Link>
    </div>
  ),
  component: Page,
});

function Page() {
  const { slug } = Route.useParams();
  const { data: a } = useSuspenseQuery(articleQuery(slug));
  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <Link to="/consejos" className="inline-flex items-center gap-2 text-sm text-primary">
        <ArrowLeft className="h-4 w-4" /> Consejos de salud
      </Link>
      <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-primary">
        {a.category}
      </p>
      <h1 className="mt-3 text-4xl leading-tight md:text-5xl">{a.title}</h1>
      <img
        src={articleImage(a.image_url, a.slug.length)}
        alt=""
        className="mt-10 aspect-[16/9] w-full rounded-3xl object-cover"
      />
      <div className="mt-10 space-y-5 text-lg leading-relaxed text-foreground/85">
        {a.body.split(/\n\s*\n/).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <p className="mt-10 rounded-2xl bg-muted p-5 text-sm text-muted-foreground">
        Este contenido es informativo y no sustituye el consejo de un profesional sanitario.
      </p>
    </article>
  );
}
