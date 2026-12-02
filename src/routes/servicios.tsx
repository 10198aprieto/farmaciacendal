import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { ServiceCards } from "@/components/site/ServiceCards";

export const Route = createFileRoute("/servicios")({
  head: () =>
    pageHead(
      "Servicios | Farmacia Cendal",
      "Atención farmacéutica, dispensación de medicamentos, dermocosmética, cuidado infantil y más en Farmacia Cendal, Arroyo de la Encomienda.",
    ),
  component: () => (
    <>
      <PageHero
        eyebrow="Servicios"
        title="Cuidamos de tu salud en cada etapa"
        text="Pregúntanos en la farmacia por cualquier servicio: estaremos encantados de orientarte."
      />
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5">
          <ServiceCards />
        </div>
      </section>
    </>
  ),
});
