import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/privacidad")({
  head: () =>
    pageHead(
      "Política de privacidad | Farmacia Cendal",
      "Política de privacidad de la web de Farmacia Cendal.",
    ),
  component: () => (
    <>
      <PageHero eyebrow="Información legal" title="Política de privacidad" />
      <section className="mx-auto max-w-3xl px-5 py-16 text-muted-foreground">
        <p className="rounded-2xl bg-beige p-6">
          Texto pendiente: la farmacia debe facilitar el texto legal definitivo (titular, CIF y
          datos registrales) redactado por su asesor.
        </p>
      </section>
    </>
  ),
});
