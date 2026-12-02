import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { signInWithGoogle } from "@/lib/google-auth";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/auth")({
  head: () => ({
    ...pageHead(
      "Acceso administración | Farmacia Cendal",
      "Acceso privado al panel de Farmacia Cendal.",
    ),
    meta: [
      ...pageHead("Acceso administración | Farmacia Cendal", "Acceso privado").meta,
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

const G = () => (
  <svg
    aria-hidden="true"
    width="18"
    height="18"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
  >
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
    />
  </svg>
);

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const go = (has: boolean) => {
      if (has) navigate({ to: "/admin" });
    };
    supabase.auth.getSession().then(({ data }) => go(!!data.session));
    const { data } = supabase.auth.onAuthStateChange((ev, session) => {
      if (ev === "SIGNED_IN") go(!!session);
    });
    return () => data.subscription.unsubscribe();
  }, [navigate]);

  const google = async () => {
    const r = await signInWithGoogle();
    if (r.error) return setMsg("No se pudo iniciar sesión con Google.");
    if (r.redirected) return;
    navigate({ to: "/admin" });
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") ?? "");
    const password = String(f.get("password") ?? "");
    setBusy(true);
    setMsg(null);
    if (mode === "in") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (error) return setMsg("Correo o contraseña incorrectos.");
      navigate({ to: "/admin" });
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth` },
      });
      setBusy(false);
      setMsg(
        error
          ? "No se pudo crear la cuenta."
          : "Revisa tu correo para confirmar la cuenta y después inicia sesión.",
      );
    }
  };

  const input =
    "mt-2 w-full rounded-xl border border-input bg-card px-4 py-3 outline-hidden focus:border-primary";
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-sage-soft px-5 py-16">
      <div className="w-full max-w-md rounded-3xl bg-card p-8 shadow-soft">
        <h1 className="text-3xl">Panel de la farmacia</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Acceso privado para el equipo de Farmacia Cendal.
        </p>
        <button
          onClick={google}
          className="mt-6 flex w-full items-center justify-center gap-[10px] rounded-full border border-[#747775] bg-[#FFFFFF] px-3 py-2.5 text-sm font-medium text-[#1F1F1F]"
        >
          <G /> Continuar con Google
        </button>
        <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />o con correo
          <span className="h-px flex-1 bg-border" />
        </div>
        <form onSubmit={submit} className="space-y-4">
          <label className="block text-sm font-medium">
            Correo electrónico
            <input name="email" type="email" required className={input} />
          </label>
          <label className="block text-sm font-medium">
            Contraseña
            <input name="password" type="password" required minLength={8} className={input} />
          </label>
          <button
            disabled={busy}
            className="w-full rounded-full bg-primary py-3 font-semibold text-primary-foreground disabled:opacity-60"
          >
            {mode === "in" ? "Entrar" : "Crear cuenta"}
          </button>
        </form>
        {msg && (
          <p role="status" className="mt-4 rounded-xl bg-muted p-3 text-sm">
            {msg}
          </p>
        )}
        <button
          onClick={() => setMode(mode === "in" ? "up" : "in")}
          className="mt-4 text-sm text-primary underline-offset-4 hover:underline"
        >
          {mode === "in" ? "¿Primera vez? Crea la cuenta" : "Ya tengo cuenta"}
        </button>
      </div>
    </section>
  );
}
