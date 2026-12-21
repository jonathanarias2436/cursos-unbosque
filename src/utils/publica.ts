export const rutaPublica = (ruta: string) =>
  `${import.meta.env.BASE_URL}${ruta.replace(/^\/+/, "")}`;
