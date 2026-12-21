import {
  configuracionModuloTalentoHumano,
  type ConfiguracionModulo,
} from "./moduloTalentoHumano";
import { rutaPublica } from "../utils/publica";

export type Entrada = {
  id: string;
  titulo: string;
  descripcion: string;
  documentoPdf?: string;
  videoMp4?: string;
  modulo?: ConfiguracionModulo;
};

export type Categoria = {
  id: string;
  titulo: string;
  icono: string;
  entradas: Entrada[];
};

export type Area = {
  id: string;
  titulo: string;
  color: string;
  categorias: Categoria[];
};

export const areas: Area[] = [
  {
    id: "talento-humano",
    titulo: "Talento Humano",
    color: "#3b82f6",
    categorias: [
      {
        id: "politicas",
        titulo: "Políticas",
        icono: rutaPublica("/icon/politica-de-privacidad.gif"),
        entradas: [
          {
            id: "politicas-de-gestion-del-talento-humano-administrativo-2026",
            titulo:
              "Políticas de Gestión del Talento Humano Administrativo 2026",
            descripcion:
              "Documento de estudio con contenido organizado y evaluación de 20 preguntas.",
            documentoPdf:
              rutaPublica(
                "/documentos/talento-humano/politicas/Politica-de-Gestion-del-Talento-Humano-Administrativo-2026.pdf",
              ),
            videoMp4: rutaPublica(
              "/documentos/talento-humano/politicas/Politica-talento-humano-2026/Política_Talento_Humano_2026.mp4",
            ),
            modulo: configuracionModuloTalentoHumano,
          },
        ],
      },
      {
        id: "gestion-administrativa",
        titulo: "Gestión administrativa",
        icono: rutaPublica("/icon/gestion.gif"),
        entradas: [
          {
            id: "gestion-documental",
            titulo: "Gestión documental",
            descripcion:
              "Procedimientos y orientaciones para la administración documental.",
          },
        ],
      },
      {
        id: "gestion-calidad",
        titulo: "Gestión de calidad",
        icono: rutaPublica("/icon/calidad.gif"),
        entradas: [
          {
            id: "atencion-usuarios",
            titulo: "Atención de usuarios",
            descripcion:
              "Lineamientos para ofrecer una atención clara, oportuna y confiable.",
          },
        ],
      },
    ],
  },
];
