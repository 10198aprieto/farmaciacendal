import { describe, expect, it } from "vitest";
import { publicAssetUrl } from "@/lib/assets";

describe("fotos alojadas en Lovable", () => {
  it("usa una dirección absoluta para que también carguen en Vercel", () => {
    expect(publicAssetUrl("/__l5e/assets-v1/foto-id/fachada.png")).toBe(
      "https://farmaciacendal.lovable.app/__l5e/assets-v1/foto-id/fachada.png",
    );
  });

  it("no cambia las fotos con dirección completa ni los archivos de la propia web", () => {
    expect(publicAssetUrl("https://example.com/foto.jpg")).toBe("https://example.com/foto.jpg");
    expect(publicAssetUrl("/favicon.png")).toBe("/favicon.png");
  });
});
