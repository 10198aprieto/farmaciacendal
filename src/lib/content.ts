export type Hours = { day: string; time: string }[];
export type Contact = { address: string; city: string; phone: string };
export const defaultContact: Contact = {
  address: "Calle Carromajada, 9, La Flecha",
  city: "47195 Arroyo de la Encomienda (Valladolid)",
  phone: "983 40 93 35",
};
export const phoneHref = (p: string) => `tel:+34${p.replace(/\D/g, "")}`;
