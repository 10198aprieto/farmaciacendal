import { Link } from "@tanstack/react-router";
import { Instagram, MapPin, Phone, Clock } from "lucide-react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { nav, site } from "@/lib/site";
import { contentQuery } from "@/lib/content.functions";
import { phoneHref } from "@/lib/content";
import logo from "@/assets/logo.jpg.asset.json";

export function SiteFooter() {
  const { contact, hours } = useSuspenseQuery(contentQuery).data;
  return (
    <footer className="bg-deep text-deep-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-4">
        <div>
          <div className="h-24 w-48 overflow-hidden rounded-2xl bg-card">
            <img
              src={logo.url}
              alt="Farmacia Cendal"
              loading="lazy"
              className="h-full w-full scale-[1.6] object-contain"
            />
          </div>
          <p className="mt-4 text-sm text-deep-foreground/70">
            Tu farmacia de confianza en La Flecha, Arroyo de la Encomienda.
          </p>
          <a
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm hover:text-accent"
          >
            <Instagram className="h-4 w-4" /> {site.instagramHandle}
          </a>
        </div>
        <div>
          <h3 className="text-lg">Contacto</h3>
          <p className="mt-4 flex gap-2 text-sm text-deep-foreground/80">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            {contact.address}, {contact.city}
          </p>
          <a
            href={phoneHref(contact.phone)}
            className="mt-3 flex gap-2 text-sm text-deep-foreground/80 hover:text-accent"
          >
            <Phone className="h-4 w-4" />
            {contact.phone}
          </a>
        </div>
        <div>
          <h3 className="flex items-center gap-2 text-lg">
            <Clock className="h-4 w-4" />
            Horario
          </h3>
          <ul className="mt-4 space-y-1.5 text-sm text-deep-foreground/80">
            {hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.day}</span>
                <span>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-lg">Navegación</h3>
          <ul className="mt-4 space-y-2 text-sm text-deep-foreground/80">
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-accent">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-deep-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-deep-foreground/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Farmacia Cendal. Todos los derechos reservados.</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/aviso-legal" className="hover:text-accent">
              Aviso legal
            </Link>
            <Link to="/privacidad" className="hover:text-accent">
              Política de privacidad
            </Link>
            <Link to="/cookies" className="hover:text-accent">
              Política de cookies
            </Link>
            <Link to="/admin" className="hover:text-accent">
              Acceso farmacia
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
