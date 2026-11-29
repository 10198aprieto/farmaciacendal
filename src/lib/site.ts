// Datos fijos de la web; horario, contacto, servicios y artículos se editan en el panel.
export const site = {
  name: "Farmacia Cendal",
  tagline: "Más que una farmacia",
  instagram: "https://www.instagram.com/farmacia.cendal/",
  instagramHandle: "@farmacia.cendal",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Farmacia+Cendal,+Calle+Carromajada+9,+47195+Arroyo+de+la+Encomienda",
  mapEmbed:
    "https://www.google.com/maps?q=Farmacia+Cendal,+Calle+Carromajada+9,+47195+Arroyo+de+la+Encomienda&output=embed",
};

export const nav = [
  { to: "/", label: "Inicio" },
  { to: "/la-farmacia", label: "La farmacia" },
  { to: "/servicios", label: "Servicios" },
  { to: "/consejos", label: "Consejos de salud" },
  { to: "/contacto", label: "Contacto" },
] as const;

// Enlaces de publicaciones de Instagram a mostrar (p. ej. "https://www.instagram.com/p/XXXX/").
export const instagramPosts: string[] = [
  "https://www.instagram.com/p/DZDNHovoTSh/",
  "https://www.instagram.com/p/Dbp6SI8jcjX/",
  "https://www.instagram.com/p/DbTY6iRDfCH/",
  "https://www.instagram.com/p/DXObeFgjTWv/",
  "https://www.instagram.com/p/DW_UT0zDZs9/",
  "https://www.instagram.com/p/DW8raN5jakP/",
];
