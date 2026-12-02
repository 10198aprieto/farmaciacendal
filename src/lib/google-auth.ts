// Acceso con Google. El servicio de cuentas de Lovable solo se alcanza por
// URL relativa cuando la web se sirve desde una dirección de Lovable; en
// cualquier otro alojamiento (Vercel, dominio propio) hay que usar la URL
// absoluta del mismo servicio, si no el botón acaba en una página de error.
import { createLovableAuth } from "@lovable.dev/cloud-auth-js";
import { supabase } from "@/integrations/supabase/client";

const LOVABLE_ZONES = [
  "lovable.app",
  "lovableproject.com",
  "lovableproject-dev.com",
  "gpt-eng.com",
  "gptengineer.run",
];

// Dirección publicada en Lovable: su broker responde aunque la web esté
// alojada fuera, y devuelve los tokens a la dirección autorizada.
const PUBLISHED_BROKER = "https://farmaciacendal.lovable.app/~oauth/initiate";

export function oauthBrokerUrlFor(host: string): string {
  if (LOVABLE_ZONES.some((zone) => host === zone || host.endsWith("." + zone))) {
    return "/~oauth/initiate";
  }
  return import.meta.env["VITE_LOVABLE_OAUTH_BROKER_URL"] || PUBLISHED_BROKER;
}

function brokerUrl(): string {
  return oauthBrokerUrlFor(window.location.hostname);
}

export async function signInWithGoogle() {
  const auth = createLovableAuth({ oauthBrokerUrl: brokerUrl() });
  const result = await auth.signInWithOAuth("google", {
    redirect_uri: `${window.location.origin}/auth`,
  });

  if (result.redirected) return result;
  if (result.error) return result;

  try {
    await supabase.auth.setSession(result.tokens);
  } catch (e) {
    return { error: e instanceof Error ? e : new Error(String(e)) };
  }
  return result;
}
