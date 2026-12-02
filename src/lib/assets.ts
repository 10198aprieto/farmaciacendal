const LOVABLE_ASSET_ORIGIN = "https://farmaciacendal.lovable.app";

// Las rutas /__l5e solo existen en Lovable. En Vercel o en el dominio propio
// hay que pedir esos archivos a la dirección pública donde están alojados.
export function publicAssetUrl(url: string) {
  if (!url.startsWith("/__l5e/")) return url;
  return `${LOVABLE_ASSET_ORIGIN}${url}`;
}
