import { createFileRoute } from "@tanstack/react-router";
import { Camera, HeartHandshake, ShieldCheck, Sparkles, UserRound } from "lucide-react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { pageHead } from "@/lib/seo";
import { contentQuery } from "@/lib/content.functions";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/la-farmacia")({
  head: () =>
    pageHead(
      "La farmacia | Farmacia Cendal",
      "Conoce la filosofía de Farmacia Cendal: cercanía, atención individualizada y compromiso con tu salud en La Flecha.",
    ),
  component: Page,
});

const values = [
  {
    icon: HeartHandshake,
    t: "Cercanía con los pacientes",
    d: "Conocemos a nuestros vecinos y les tratamos como nos gusta que nos traten.",
  },
  {
    icon: UserRound,
    t: "Atención individualizada",
    d: "Cada persona es única, y así es nuestro consejo.",
  },
  {
    icon: ShieldCheck,
    t: "Profesionalidad y confianza",
    d: "Rigor y formación para ofrecerte la mejor orientación.",
  },
  {
    icon: Sparkles,
    t: "Compromiso con tu bienestar",
    d: "Te acompañamos en el cuidado de tu salud en cada etapa.",
  },
];

function Page() {
  const { photos } = useSuspenseQuery(contentQuery).data;
  return (
    <>
      <PageHero
        eyebrow="La farmacia"
        title="Una farmacia cercana, hecha para cuidarte"
        text="En Farmacia Cendal, en La Flecha, trabajamos cada día para que te sientas escuchado y bien atendido."
      />
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.t} delay={i * 80}>
              <div className="h-full rounded-3xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:shadow-soft">
                <v.icon className="h-8 w-8 text-primary" strokeWidth={1.5} />
                <h2 className="mt-5 text-2xl">{v.t}</h2>
                <p className="mt-2 text-muted-foreground">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-beige/60 py-24">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="text-3xl md:text-4xl">Nuestro espacio y nuestro equipo</h2>
          {photos.length > 0 ? (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((p) => (
                <figure key={p.id} className="overflow-hidden rounded-3xl bg-card">
                  <img
                    src={p.url}
                    alt={p.caption || "Farmacia Cendal"}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  {p.caption && (
                    <figcaption className="p-4 text-sm text-muted-foreground">
                      {p.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          ) : (
            <>
              <p className="mt-3 text-muted-foreground">
                Próximamente fotografías reales de la farmacia y del equipo.
              </p>
              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {["Fachada", "Interior", "Equipo"].map((l) => (
                  <div
                    key={l}
                    className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-sage bg-card text-muted-foreground"
                  >
                    <Camera className="h-8 w-8" strokeWidth={1.3} />
                    <span className="text-sm">{l} — foto pendiente</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
