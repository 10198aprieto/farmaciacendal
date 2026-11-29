import piel from "@/assets/consejos-piel.jpg";
import bienestar from "@/assets/consejos-bienestar.jpg";
export const articleImage = (url: string | null, i = 0) => url || (i % 2 === 0 ? piel : bienestar);
