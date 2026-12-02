import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { site } from "@/lib/site";
import { contentQuery } from "@/lib/content.functions";
import { phoneHref } from "@/lib/content";
import { supabase } from "@/integrations/supabase/client";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/contacto")({
  head: () =>
    pageHead(
      "Contacto y cómo llegar | Farmacia Cendal",
      "Farmacia Cendal: Calle Carromajada, 9, La Flecha, Arroyo de la Encomienda. Teléfono 983 40 93 35. Horario y mapa.",
    ),
  component: Page,
});

const schema = z.object({
  name: z.string().trim().min(2, "Indica tu nombre").max(100),
  email: z.string().trim().email("Correo electrónico no válido").max(255),
  subject: z.string().trim().min(3, "Indica un asunto").max(150),
  message: z.string().trim().min(10, "El mensaje es demasiado corto").max(2000),
});
type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

function Field({
  label,
  name,
  error,
  textarea,
}: {
  label: string;
  name: string;
  error?: string | undefined;
  textarea?: boolean;
}) {
  const cls =
    "mt-2 w-full rounded-xl border border-input bg-card px-4 py-3 outline-hidden transition-colors focus:border-primary focus:ring-3 focus:ring-ring/20";
  return (
    <label className="block text-sm font-medium">
      {label}
      {textarea ? (
        <textarea name={name} rows={5} className={cls} aria-invalid={!!error} />
      ) : (
        <input
          name={name}
          type={name === "email" ? "email" : "text"}
          className={cls}
          aria-invalid={!!error}
        />
      )}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}

function Page() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const { contact, hours } = useSuspenseQuery(contentQuery).data;
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const r = schema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!r.success) {
      const errs: Errors = {};
      for (const i of r.error.issues) errs[i.path[0] as keyof Errors] ??= i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    const form = e.currentTarget;
    setSending(true);
    setFailed(false);
    const { error } = await supabase.from("contact_messages").insert(r.data);
    setSending(false);
    if (error) return setFailed(true);
    setSent(true);
    form.reset();
  };
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title="Estamos aquí para ayudarte"
        text="Visítanos, llámanos o escríbenos."
      />
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-5">
            <div className="rounded-3xl border border-border bg-card p-7">
              <p className="flex gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-primary" />
                <span>
                  {contact.address}
                  <br />
                  {contact.city}
                </span>
              </p>
              <p className="mt-4 flex gap-3">
                <Phone className="h-5 w-5 text-primary" />
                {contact.phone}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={phoneHref(contact.phone)}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:shadow-soft"
                >
                  <Phone className="h-4 w-4" /> Llamar
                </a>
                <a
                  href={site.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-primary px-5 py-2.5 text-sm font-semibold text-primary hover:bg-secondary"
                >
                  <Navigation className="h-4 w-4" /> Cómo llegar
                </a>
              </div>
            </div>
            <div className="rounded-3xl bg-sage-soft p-7">
              <h2 className="flex items-center gap-2 text-2xl">
                <Clock className="h-5 w-5 text-primary" /> Horario
              </h2>
              <ul className="mt-4 space-y-2">
                {hours.map((h) => (
                  <li key={h.day} className="flex justify-between border-b border-sage/60 pb-2">
                    <span>{h.day}</span>
                    <strong className="font-semibold">{h.time}</strong>
                  </li>
                ))}
              </ul>
            </div>
            <iframe
              title="Mapa de Farmacia Cendal"
              src={site.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full rounded-3xl border border-border"
            />
          </div>
          <form
            onSubmit={onSubmit}
            noValidate
            className="h-fit space-y-5 rounded-3xl border border-border bg-card p-8 md:p-10"
          >
            <h2 className="text-3xl">Escríbenos</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Nombre" name="name" error={errors.name} />
              <Field label="Correo electrónico" name="email" error={errors.email} />
            </div>
            <Field label="Asunto" name="subject" error={errors.subject} />
            <Field label="Mensaje" name="message" error={errors.message} textarea />
            <button
              type="submit"
              disabled={sending}
              className="w-full disabled:opacity-60 rounded-full bg-primary py-3.5 font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-soft"
            >
              {sending ? "Enviando…" : "Enviar mensaje"}
            </button>
            {failed && (
              <p role="alert" className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">
                No se pudo enviar el mensaje. Inténtalo de nuevo o llámanos.
              </p>
            )}
            {sent && (
              <p role="status" className="rounded-xl bg-sage-soft p-4 text-sm">
                Gracias, hemos recibido tu mensaje.
              </p>
            )}
            <p className="text-xs text-muted-foreground">
              Para consultas urgentes, llámanos por teléfono.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
