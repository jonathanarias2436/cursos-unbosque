import { areas, type Area, type Categoria, type Entrada } from "../data/taxonomia";

export const crearRutaEntrada = (
  areaId: string,
  categoriaId: string,
  entradaId: string,
) => `/${areaId}/${categoriaId}/${entradaId}`;

export const crearRutaArea = (areaId: string) => `/${areaId}`;

export const crearRutaCategoria = (areaId: string, categoriaId: string) =>
  `/${areaId}/${categoriaId}`;

export const encontrarCategoria = (
  areaId: string,
  categoriaId: string,
): { area: Area; categoria: Categoria } | null => {
  const area = areas.find((item) => item.id === areaId);
  const categoria = area?.categorias.find((item) => item.id === categoriaId);

  return area && categoria ? { area, categoria } : null;
};

export const encontrarEntrada = (
  areaId: string,
  categoriaId: string,
  entradaId: string,
): {
  area: Area;
  categoria: Categoria;
  entrada: Entrada;
} | null => {
  const area = areas.find((item) => item.id === areaId);
  const categoria = area?.categorias.find((item) => item.id === categoriaId);
  const entrada = categoria?.entradas.find((item) => item.id === entradaId);

  return area && categoria && entrada ? { area, categoria, entrada } : null;
};
