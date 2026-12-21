export type RespuestaGuardada = {
  opcion: string;
  correcta: boolean;
  respondidaEn: string;
};

export type Intento = {
  id: string;
  iniciadaEn: string;
  finalizadaEn?: string;
  estado: "en_progreso" | "finalizado" | "interrumpido";
  respuestas: Record<string, RespuestaGuardada>;
};

export type ProgresoModulo = {
  intentoActual: Intento | null;
  historial: Intento[];
};

export const crearIntento = (): Intento => ({
  id: crypto.randomUUID(),
  iniciadaEn: new Date().toISOString(),
  estado: "en_progreso",
  respuestas: {},
});

export const puntajeIntento = (
  intento: Intento,
  cantidadPreguntas: number,
) =>
  (Object.values(intento.respuestas).filter((respuesta) => respuesta.correcta)
    .length /
    cantidadPreguntas) *
  100;

export const progresoKey = (correo: string, moduleId: string) =>
  `sibelok-progreso:${correo}:${moduleId}`;

export const leerProgreso = (
  correo: string,
  moduleId: string,
): ProgresoModulo => {
  const clave = progresoKey(correo, moduleId);

  try {
    const guardado = localStorage.getItem(clave);
    if (guardado) {
      return JSON.parse(guardado) as ProgresoModulo;
    }
  } catch (error) {
    console.warn("No se pudo leer el progreso guardado.", error);
    localStorage.removeItem(clave);
  }

  return { intentoActual: crearIntento(), historial: [] };
};

export const guardarProgreso = (
  correo: string,
  moduleId: string,
  progreso: ProgresoModulo,
) => {
  localStorage.setItem(progresoKey(correo, moduleId), JSON.stringify(progreso));
};

export const obtenerMejorPuntaje = (
  correo: string,
  moduleId: string,
  cantidadPreguntas: number,
) => {
  const progreso = leerProgreso(correo, moduleId);
  const puntajes = progreso.historial.map((intento) =>
    puntajeIntento(intento, cantidadPreguntas),
  );

  return puntajes.length ? Math.max(...puntajes) : null;
};
