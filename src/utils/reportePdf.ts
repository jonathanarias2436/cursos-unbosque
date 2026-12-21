import type { Intento } from "./progreso";
import { puntajeIntento } from "./progreso";
import { rutaPublica } from "./publica";

type DatosReportePdf = {
  titulo: string;
  nombreUsuario: string;
  correo: string;
  nombres: string;
  apellidos: string;
  area: string;
  totalPreguntas: number;
  calificacionActual: number;
  respuestasCorrectas: number;
  mejorPuntaje: number | null;
  ultimaPuntuacion: number | null;
  promedio: number | null;
  intentosRegistrados: number;
  intentos: Intento[];
};

const formatearPuntaje = (puntaje: number) =>
  Math.round(puntaje).toString();

const crearNombreArchivo = (titulo: string) =>
  titulo
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();

const convertirBlobADataUrl = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const lector = new FileReader();
    lector.onload = () => resolve(String(lector.result));
    lector.onerror = () => reject(lector.error);
    lector.readAsDataURL(blob);
  });

export const generarReportePdf = async ({
  titulo,
  nombreUsuario,
  correo,
  nombres,
  apellidos,
  area,
  totalPreguntas,
  calificacionActual,
  respuestasCorrectas,
  mejorPuntaje,
  ultimaPuntuacion,
  promedio,
  intentosRegistrados,
  intentos,
}: DatosReportePdf) => {
  const respuestaLogo = await fetch(
    rutaPublica("/icon/universidad-bosque.png"),
  );
  if (!respuestaLogo.ok) {
    throw new Error("No se pudo cargar el logo institucional.");
  }

  const logo = await convertirBlobADataUrl(await respuestaLogo.blob());
  const { jsPDF } = await import("jspdf");
  const documento = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });
  const margen = 15;
  const anchoContenido = 180;
  let y = 16;

  documento.setFillColor(255, 255, 255);
  documento.rect(0, 0, 210, 34, "F");
  documento.setFillColor(253, 117, 25);
  documento.rect(0, 31, 210, 3, "F");
  documento.addImage(logo, "PNG", margen, 9, 45, 15.6);
  documento.setTextColor(23, 32, 51);
  documento.setFont("helvetica", "bold");
  documento.setFontSize(15);
  documento.text("Reporte de avance", 70, 18);
  documento.setFont("helvetica", "normal");
  documento.setFontSize(9);
  documento.text("Universidad El Bosque", 70, 25);

  y = 46;
  documento.setTextColor(23, 32, 51);
  documento.setFont("helvetica", "bold");
  documento.setFontSize(16);
  documento.text(titulo, margen, y, { maxWidth: anchoContenido });
  y += 10;
  documento.setFont("helvetica", "normal");
  documento.setFontSize(10);
  documento.text(`Usuario: ${nombreUsuario}`, margen, y);
  y += 6;
  documento.text(`Correo: ${correo}`, margen, y);
  y += 6;
  documento.text(`Nombre(s): ${nombres}`, margen, y);
  y += 6;
  documento.text(`Apellido(s): ${apellidos}`, margen, y);
  y += 6;
  documento.text(`Área: ${area}`, margen, y);
  y += 6;
  documento.text(
    `Fecha de generación: ${new Date().toLocaleString("es-CO")}`,
    margen,
    y,
  );

  y += 12;
  documento.setFillColor(237, 243, 251);
  documento.roundedRect(margen, y, anchoContenido, 48, 3, 3, "F");
  documento.setTextColor(23, 32, 51);
  documento.setFont("helvetica", "bold");
  documento.setFontSize(11);
  documento.text("Resumen de métricas", margen + 5, y + 8);
  documento.setFont("helvetica", "normal");
  documento.setFontSize(10);

  const resumenPdf = [
    ["Calificación actual", `${formatearPuntaje(calificacionActual)} / 100`],
    ["Respuestas correctas", `${respuestasCorrectas}/${totalPreguntas}`],
    [
      "Mejor puntaje",
      mejorPuntaje === null
        ? "Sin registro"
        : `${formatearPuntaje(mejorPuntaje)} / 100`,
    ],
    [
      "Último puntaje",
      ultimaPuntuacion === null
        ? "Sin registro"
        : `${formatearPuntaje(ultimaPuntuacion)} / 100`,
    ],
    [
      "Promedio",
      promedio === null
        ? "Sin registro"
        : `${formatearPuntaje(promedio)} / 100`,
    ],
    ["Intentos registrados", String(intentosRegistrados)],
  ];

  resumenPdf.forEach(([etiqueta, valor], indice) => {
    const columna = indice % 2;
    const fila = Math.floor(indice / 2);
    const x = margen + 5 + columna * 88;
    const yFila = y + 17 + fila * 10;
    documento.setFont("helvetica", "normal");
    documento.text(etiqueta, x, yFila);
    documento.setFont("helvetica", "bold");
    documento.text(valor, x + 44, yFila);
  });

  y += 60;
  documento.setFont("helvetica", "bold");
  documento.setFontSize(12);
  documento.text("Historial de intentos", margen, y);
  y += 8;

  if (!intentos.length) {
    documento.setFont("helvetica", "normal");
    documento.setFontSize(10);
    documento.text("No hay intentos registrados.", margen, y);
  } else {
    intentos.forEach((intento, indice) => {
      const correctasIntento = Object.values(intento.respuestas).filter(
        (respuesta) => respuesta.correcta,
      ).length;
      const puntaje = puntajeIntento(intento, totalPreguntas);
      const estado = intento.estado.replace("_", " ");
      const inicio = new Date(intento.iniciadaEn).toLocaleString("es-CO");
      const fin = intento.finalizadaEn
        ? new Date(intento.finalizadaEn).toLocaleString("es-CO")
        : "En progreso";

      if (y > 265) {
        documento.addPage();
        y = 20;
      }

      documento.setFillColor(indice % 2 === 0 ? 247 : 237, 243, 251);
      documento.roundedRect(margen, y - 4, anchoContenido, 30, 2, 2, "F");
      documento.setFont("helvetica", "bold");
      documento.setFontSize(10);
      documento.text(`Intento ${indice + 1}`, margen + 4, y + 2);
      documento.setFont("helvetica", "normal");
      documento.setFontSize(8);
      documento.text(`Estado: ${estado}`, margen + 4, y + 9);
      documento.text(`Inicio: ${inicio}`, margen + 4, y + 15);
      documento.text(`Fin: ${fin}`, margen + 4, y + 21);
      documento.text(
        `Correctas: ${correctasIntento}/${totalPreguntas}`,
        115,
        y + 9,
      );
      documento.text(
        `Puntaje: ${formatearPuntaje(puntaje)} / 100`,
        115,
        y + 15,
      );
      y += 36;
    });
  }

  const paginas = documento.getNumberOfPages();
  for (let pagina = 1; pagina <= paginas; pagina += 1) {
    documento.setPage(pagina);
    documento.setFont("helvetica", "normal");
    documento.setFontSize(8);
    documento.setTextColor(93, 107, 128);
    documento.text(
      `Universidad El Bosque · Página ${pagina} de ${paginas}`,
      105,
      287,
      { align: "center" },
    );
  }

  documento.save(
    `reporte-${crearNombreArchivo(titulo) || "documento"}.pdf`,
  );
};
