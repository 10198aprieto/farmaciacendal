import { describe, expect, it } from "vitest";
import { oauthBrokerUrlFor } from "@/lib/google-auth";

// El botón «Continuar con Google» solo funciona fuera de Lovable si pide el
// acceso a una dirección absoluta: la ruta relativa no existe en Vercel.
describe("acceso con Google según el alojamiento", () => {
  it("usa la dirección absoluta del servicio en Vercel y en local", () => {
    expect(oauthBrokerUrlFor("farmaciacendal.vercel.app")).toBe(
      "https://farmaciacendal.lovable.app/~oauth/initiate",
    );
    expect(oauthBrokerUrlFor("localhost")).toBe(
      "https://farmaciacendal.lovable.app/~oauth/initiate",
    );
  });

  it("sigue usando la ruta propia dentro de las direcciones de Lovable", () => {
    expect(oauthBrokerUrlFor("farmaciacendal.lovable.app")).toBe("/~oauth/initiate");
    expect(oauthBrokerUrlFor("id-preview--abc.lovable.app")).toBe("/~oauth/initiate");
  });
});
