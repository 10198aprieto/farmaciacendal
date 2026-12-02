import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Phone, ShieldCheck, Smile, HeartPulse } from "lucide-react";
import hero from "@/assets/fachada-cendal-mejorada.png.asset.json";
import { useSuspenseQuery } from "@tanstack/react-query";
import { site } from "@/lib/site";
import { contentQuery } from "@/lib/content.functions";
import { phoneHref } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { reviewsQuery } from "@/lib/google.functions";
import { Reveal } from "@/components/site/Reveal";
import { ServiceCards } from "@/components/site/ServiceCards";
import { Reviews } from "@/components/site/Reviews";
import { ReviewBanner } from "@/components/site/ReviewBanner";
import { InstagramSection } from "@/components/site/InstagramSection";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Farmacia Cendal | Farmacia en Arroyo de la Encomienda y La Flecha",
      "Tu farmacia de confianza en La Flecha, Arroyo de la Encomienda (Valladolid). Atención farmacéutica cercana y personalizada.",
    ),
  loader: ({ context }) => context.queryClient.ensureQueryData(reviewsQuery),
  component: Index,
});

function Index() {
  const { contact, hours } = useSuspenseQuery(contentQuery).data;
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 lg:grid-cols-[1.05fr_1fr] lg:pt-16">
          <div className="entrance">
            <p className="inline-flex items-center gap-2 rounded-full bg-sage-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <MapPin className="h-3.5 w-3.5" /> La Flecha · Arroyo de la Encomienda
            </p>
            <h1 className="mt-6 text-5xl leading-[1.05] md:text-6xl xl:text-7xl">
              Tu farmacia de confianza en <em className="text-primary">Arroyo de la Encomienda</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Cuidamos de ti y de los tuyos con atención farmacéutica cercana y personalizada.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/servicios"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-soft"
              >
                Conoce nuestros servicios{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={site.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card px-7 py-3.5 font-semibold text-primary transition-all hover:border-primary"
              >
                <MapPin className="h-4 w-4" /> Cómo llegar
              </a>
            </div>
            <a
              href={phoneHref(contact.phone)}
              className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
            >
              <Phone className="h-4 w-4" /> Llámanos:{" "}
              <strong className="text-foreground">{contact.phone}</strong>
            </a>
          </div>
          <Reveal className="photo-entrance relative" delay={120}>
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-sage-soft" aria-hidden />
            <img
              src={hero.url}
              alt="Fachada y entrada de Farmacia Cendal"
              fetchPriority="high"
              width={1447}
              height={1087}
              className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft"
            />
            {hours[0] && (
              <div className="absolute -bottom-6 left-6 rounded-2xl bg-card px-5 py-4 shadow-soft">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  {hours[0].day}
                </p>
                <p className="font-display text-lg text-primary">{hours[0].time}</p>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      <ReviewBanner />

      <section className="bg-beige/60 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Farmacia Cendal
            </p>
            <h2 className="mt-3 text-4xl md:text-5xl">Más que una farmacia</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              En Farmacia Cendal creemos en una atención cercana, profesional y comprometida con la
              salud de cada paciente. Nos tomamos el tiempo de escucharte para ofrecerte el consejo
              que necesitas.
            </p>
            <Link
              to="/la-farmacia"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
            >
              Conoce la farmacia <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {[
              { icon: Smile, t: "Cercanía", d: "Un trato amable y de tú a tú." },
              {
                icon: ShieldCheck,
                t: "Profesionalidad",
                d: "Consejo riguroso en el que puedes confiar.",
              },
              { icon: HeartPulse, t: "Compromiso", d: "Tu salud y bienestar, nuestra prioridad." },
            ].map((v, i) => (
              <Reveal key={v.t} delay={i * 100}>
                <div className="flex items-start gap-4 rounded-3xl bg-card p-6">
                  <v.icon className="h-7 w-7 shrink-0 text-primary" strokeWidth={1.5} />
                  <div>
                    <h3 className="text-xl">{v.t}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{v.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Servicios
            </p>
            <h2 className="mt-3 max-w-2xl text-4xl md:text-5xl">
              Todo lo que necesitas para cuidarte
            </h2>
          </Reveal>
          <div className="mt-12">
            <ServiceCards />
          </div>
        </div>
      </section>

      <Reviews />
      <InstagramSection />

      <section className="px-5 pb-24">
        <Reveal className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-[2rem] bg-primary px-8 py-12 text-primary-foreground md:flex-row md:items-center md:px-14">
          <div>
            <h2 className="text-3xl md:text-4xl">¿Tienes alguna duda?</h2>
            <p className="mt-2 text-primary-foreground/80">
              Llámanos o pásate por la farmacia, estaremos encantados de ayudarte.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={phoneHref(contact.phone)}
              className="inline-flex items-center gap-2 rounded-full bg-card px-6 py-3 font-semibold text-primary transition-transform hover:-translate-y-0.5"
            >
              <Phone className="h-4 w-4" /> {contact.phone}
            </a>
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 px-6 py-3 font-semibold hover:bg-primary-foreground/10"
            >
              Contacto
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
