import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { startAnalytics } from "@/lib/analytics";

const KEY = "cendal-cookies";

export function CookieConsent() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const v = localStorage.getItem(KEY);
    if (v === "accepted") void startAnalytics();
    else if (!v) setShow(true);
  }, []);
  const choose = (v: "accepted" | "rejected") => {
    localStorage.setItem(KEY, v);
    setShow(false);
    if (v === "accepted") void startAnalytics();
  };
  if (!show) return null;
  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      className="fixed inset-x-4 bottom-4 z-[70] mx-auto max-w-2xl rounded-2xl border border-border bg-card p-5 shadow-soft"
    >
      <p className="text-sm text-foreground/85">
        Usamos cookies de análisis para saber cómo se usa la web y mejorarla. Solo se activan si las
        aceptas.{" "}
        <Link to="/cookies" className="text-primary underline">
          Política de cookies
        </Link>
      </p>
      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <button
          onClick={() => choose("rejected")}
          className="rounded-full border border-border px-5 py-2 text-sm font-semibold"
        >
          Rechazar
        </button>
        <button
          onClick={() => choose("accepted")}
          className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground"
        >
          Aceptar
        </button>
      </div>
    </div>
  );
}
