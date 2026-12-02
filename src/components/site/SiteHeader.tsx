import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, MapPin } from "lucide-react";
import { nav, site } from "@/lib/site";
import logo from "@/assets/logo.jpg.asset.json";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all ${scrolled ? "border-border bg-background/90 shadow-soft backdrop-blur-md" : "border-transparent bg-background"}`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5">
        <Link
          to="/"
          className="block h-16 w-44 shrink-0 overflow-hidden"
          aria-label="Farmacia Cendal, inicio"
        >
          <img
            src={logo.url}
            alt="Farmacia Cendal"
            className="h-full w-full scale-[1.9] object-contain mix-blend-multiply"
          />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="nav-motion rounded-full px-4 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-secondary hover:text-primary"
              activeProps={{ className: "text-primary bg-secondary" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={site.directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-soft sm:inline-flex"
          >
            <MapPin className="h-4 w-4" /> Cómo llegar
          </a>
          <button
            className="rounded-full p-2 text-primary lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          className="mobile-menu-entrance border-t border-border bg-background px-5 pb-6 lg:hidden"
          aria-label="Móvil"
        >
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="block border-b border-border py-3 font-medium"
            >
              {n.label}
            </Link>
          ))}
          <a
            href={site.directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            <MapPin className="h-4 w-4" /> Cómo llegar
          </a>
        </nav>
      )}
    </header>
  );
}
