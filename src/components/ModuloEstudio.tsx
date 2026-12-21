import { useEffect, useRef, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import {
  crearIntento,
  guardarProgreso,
  leerProgreso,
  puntajeIntento,
  type Intento,
  type ProgresoModulo,
  type RespuestaGuardada,
} from "../utils/progreso";
import { generarReportePdf } from "../utils/reportePdf";
import type {
  ConfiguracionModulo,
  ContenidoSeccion,
  PreguntaCuestionario,
} from "../data/moduloTalentoHumano";

type ModuloEstudioProps = {
  moduleId: string;
  documentoPdf?: string;
  videoMp4?: string;
  configuracion: ConfiguracionModulo;
};

const intercalarOpciones = (
  pregunta: PreguntaCuestionario,
  indicePregunta: number,
) => {
  const opciones = [...pregunta.opciones];
  const desplazamiento = indicePregunta % opciones.length;
  return [
    ...opciones.slice(desplazamiento),
    ...opciones.slice(0, desplazamiento),
  ];
};

const formatearPuntaje = (puntaje: number) =>
  Math.round(puntaje).toString();

function ContenidoDocumento({
  documentoPdf,
  videoMp4,
  contenido,
}: {
  documentoPdf?: string;
  videoMp4?: string;
  contenido: ContenidoSeccion[];
}) {
  return (
    <section className="documento-estudio" aria-label="Contenido del documento">
      <div className="section-heading">
        <p className="eyebrow">Resumen básico</p>
        <p className="resumen-basico">
          Este documento presenta el propósito del tema, los conceptos
          principales y los lineamientos que orientan su aplicación. La
          introducción permite comprender el contexto, los objetivos y la
          importancia del contenido antes de revisar las secciones.
        </p>
      </div>

      {videoMp4 && (
        <figure className="documento-video">
          <video src={videoMp4} controls preload="metadata" playsInline>
            Tu navegador no admite la reproducción de video.
          </video>
          <figcaption>Video de presentación de la política</figcaption>
        </figure>
      )}

      <div className="documento-secciones">
        {contenido.map((seccion, indice) => (
          <details
            className="documento-seccion"
            key={seccion.titulo}
            open={indice === 0}
          >
            <summary>{seccion.titulo}</summary>
            <div>
              {seccion.parrafos.map((parrafo) => (
                <p key={parrafo}>{parrafo}</p>
              ))}
              {seccion.elementos && (
                <ul>
                  {seccion.elementos.map((elemento) => (
                    <li key={elemento}>{elemento}</li>
                  ))}
                </ul>
              )}
            </div>
          </details>
        ))}
      </div>

      {documentoPdf && (
        <a className="primary-button" href={documentoPdf} download>
          Descargar documento en PDF
        </a>
      )}
    </section>
  );
}

function Pregunta({
  pregunta,
  opciones,
  respuesta,
  onResponder,
}: {
  pregunta: PreguntaCuestionario;
  opciones: string[];
  respuesta?: RespuestaGuardada;
  onResponder: (opcion: string) => void;
}) {
  const respuestaCorrecta = respuesta?.correcta;

  return (
    <article className="pregunta">
      <h3>{pregunta.pregunta}</h3>
      <div className="opciones" role="group" aria-label={pregunta.pregunta}>
        {opciones.map((opcion, indice) => {
          const seleccionada = respuesta?.opcion === opcion;
          const esCorrecta = opcion === pregunta.respuestaCorrecta;
          let clase = "";

          if (respuesta && seleccionada && esCorrecta) {
            clase = "correcta";
          } else if (respuesta && seleccionada) {
            clase = "incorrecta";
          } else if (respuesta && esCorrecta) {
            clase = "respuesta-esperada";
          }

          return (
            <button
              type="button"
              key={opcion}
              className={clase}
              disabled={Boolean(respuesta)}
              aria-pressed={seleccionada}
              onClick={() => onResponder(opcion)}
            >
              <span aria-hidden="true">{String.fromCharCode(65 + indice)}.</span>
              {opcion}
            </button>
          );
        })}
      </div>

      {respuesta && (
        <div
          className={`nota-pregunta ${
            respuestaCorrecta ? "nota-correcta" : "nota-incorrecta"
          }`}
          role="status"
          aria-live="polite"
        >
          <strong>
            {respuestaCorrecta ? "Respuesta correcta." : "Respuesta incorrecta."}
          </strong>{" "}
          Respuesta esperada: {pregunta.respuestaCorrecta}. {pregunta.nota}
        </div>
      )}
    </article>
  );
}

export function ModuloEstudio({
  moduleId,
  documentoPdf,
  videoMp4,
  configuracion,
}: ModuloEstudioProps) {
  const { usuario } = useAuth();
  const correo = usuario?.correo || "usuario";
  const { titulo, contenido, preguntas } = configuracion;
  const [progreso, setProgreso] = useState<ProgresoModulo>(() =>
    leerProgreso(correo, moduleId),
  );
  const [generandoPdf, setGenerandoPdf] = useState(false);
  const [errorPdf, setErrorPdf] = useState("");
  const progresoRef = useRef(progreso);

  useEffect(() => {
    progresoRef.current = progreso;
    guardarProgreso(correo, moduleId, progreso);
  }, [correo, moduleId, progreso]);

  useEffect(() => {
    const finalizarPorSalida = () => {
      const actual = progresoRef.current;
      const intento = actual.intentoActual;
      if (!intento || Object.keys(intento.respuestas).length === 0) {
        return;
      }

      const interrumpido: Intento = {
        ...intento,
        estado: "interrumpido",
        finalizadaEn: new Date().toISOString(),
      };
      const progresoInterrumpido = {
        intentoActual: null,
        historial: [...actual.historial, interrumpido],
      };
      progresoRef.current = progresoInterrumpido;
      guardarProgreso(correo, moduleId, progresoInterrumpido);
    };

    window.addEventListener("pagehide", finalizarPorSalida);
    window.addEventListener("beforeunload", finalizarPorSalida);
    return () => {
      window.removeEventListener("pagehide", finalizarPorSalida);
      window.removeEventListener("beforeunload", finalizarPorSalida);
    };
  }, [correo, moduleId]);

  const intentoActual = progreso.intentoActual;
  const respuestas = intentoActual?.respuestas || {};
  const cantidadRespondida = Object.keys(respuestas).length;
  const correctas = Object.values(respuestas).filter(
    (respuesta) => respuesta.correcta,
  ).length;
  const calificacionActual =
    (correctas / preguntas.length) * 100;

  const responder = (pregunta: PreguntaCuestionario, opcion: string) => {
    if (!intentoActual || respuestas[pregunta.id]) {
      return;
    }

    const respuesta: RespuestaGuardada = {
      opcion,
      correcta: opcion === pregunta.respuestaCorrecta,
      respondidaEn: new Date().toISOString(),
    };

    setProgreso((actual) => ({
      ...actual,
      intentoActual: actual.intentoActual
        ? {
            ...actual.intentoActual,
            respuestas: {
              ...actual.intentoActual.respuestas,
              [pregunta.id]: respuesta,
            },
          }
        : null,
    }));
  };

  const finalizarIntento = () => {
    if (!intentoActual || cantidadRespondida === 0) {
      return;
    }

    const finalizado: Intento = {
      ...intentoActual,
      estado: "finalizado",
      finalizadaEn: new Date().toISOString(),
    };

    setProgreso((actual) => ({
      intentoActual: null,
      historial: [...actual.historial, finalizado],
    }));
  };

  const iniciarNuevoIntento = () => {
    setProgreso((actual) => ({
      ...actual,
      intentoActual: crearIntento(),
    }));
  };

  const puntajes = progreso.historial.map((intento) =>
    puntajeIntento(intento, preguntas.length),
  );
  const mejorPuntaje = puntajes.length ? Math.max(...puntajes) : null;
  const ultimaPuntuacion = puntajes.length
    ? puntajes[puntajes.length - 1]
    : null;
  const promedio = puntajes.length
    ? puntajes.reduce((total, valor) => total + valor, 0) / puntajes.length
    : null;

  const descargarPdf = async () => {
    setGenerandoPdf(true);
    setErrorPdf("");

    try {
      await generarReportePdf({
        titulo,
        nombreUsuario: usuario?.nombre || "Usuario institucional",
        correo,
        nombres: usuario?.nombres || usuario?.nombre || "Usuario institucional",
        apellidos: usuario?.apellidos || "",
        area: usuario?.area || "No registrada",
        totalPreguntas: preguntas.length,
        calificacionActual,
        respuestasCorrectas: correctas,
        mejorPuntaje,
        ultimaPuntuacion,
        promedio,
        intentosRegistrados: progreso.historial.length,
        intentos: [
          ...(intentoActual ? [intentoActual] : []),
          ...progreso.historial,
        ],
      });
    } catch (error) {
      console.error("No se pudo generar el reporte PDF.", error);
      setErrorPdf("No se pudo generar el reporte PDF. Intenta nuevamente.");
    } finally {
      setGenerandoPdf(false);
    }
  };

  return (
    <div className="modulo-estudio">
      <ContenidoDocumento
        documentoPdf={documentoPdf}
        videoMp4={videoMp4}
        contenido={contenido}
      />

      <section className="cuestionario" aria-labelledby="titulo-cuestionario">
        <div className="section-heading">
          <p className="eyebrow">Evaluación del módulo</p>
          <h2 id="titulo-cuestionario">{titulo}</h2>
          <p>
            Responde las {preguntas.length} preguntas. Una vez eliges una
            opción, no puede modificarse.
          </p>
        </div>

        <div className="metricas" aria-label="Métricas del módulo">
          <article
            className={
              calificacionActual <= 80 ? "metrica-calificacion-baja" : ""
            }
          >
            <span>Calificación actual</span>
            <strong>{formatearPuntaje(calificacionActual)} / 100</strong>
          </article>
          <article>
            <span>Respuestas correctas</span>
            <strong>
              {correctas}/{preguntas.length}
            </strong>
          </article>
          <article>
            <span>Mejor puntaje</span>
            <strong>
              {mejorPuntaje === null
                ? "Sin registro"
                : `${formatearPuntaje(mejorPuntaje)} / 100`}
            </strong>
          </article>
          <article>
            <span>Último puntaje</span>
            <strong>
              {ultimaPuntuacion === null
                ? "Sin registro"
                : `${formatearPuntaje(ultimaPuntuacion)} / 100`}
            </strong>
          </article>
          <article
            className={
              promedio !== null && promedio > 90
                ? "metrica-promedio-alto"
                : ""
            }
          >
            <span>Promedio</span>
            <strong>
              {promedio === null
                ? "Sin registro"
                : `${formatearPuntaje(promedio)} / 100`}
            </strong>
          </article>
          <article>
            <span>Intentos registrados</span>
            <strong>{progreso.historial.length}</strong>
          </article>
        </div>

        <div className="metricas-actions">
          <button
            className="primary-button metricas-descarga"
            type="button"
            disabled={generandoPdf}
            onClick={() => void descargarPdf()}
          >
            {generandoPdf ? "Generando PDF..." : "Descargar reporte PDF"}
          </button>
        </div>
        {errorPdf && (
          <p className="pdf-error" role="alert">
            {errorPdf}
          </p>
        )}

        {intentoActual ? (
          <>
            <div className="progreso-barra" aria-label="Progreso del cuestionario">
              <span
                style={{
                  width: `${(cantidadRespondida / preguntas.length) * 100}%`,
                }}
              />
            </div>
            <p className="progreso-texto" aria-live="polite">
              {cantidadRespondida} de {preguntas.length} preguntas
              respondidas. Cada respuesta queda guardada automáticamente.
            </p>

            <div className="preguntas">
              {preguntas.map((pregunta, indice) => (
                <Pregunta
                  key={pregunta.id}
                  pregunta={pregunta}
                  opciones={intercalarOpciones(pregunta, indice)}
                  respuesta={respuestas[pregunta.id]}
                  onResponder={(opcion) => responder(pregunta, opcion)}
                />
              ))}
            </div>

            <button
              className="primary-button finalizar"
              type="button"
              disabled={cantidadRespondida === 0}
              onClick={finalizarIntento}
            >
              Finalizar intento
            </button>
          </>
        ) : (
          <div className="resultado-final">
            <h3>Intento registrado</h3>
            <p>
              Puedes iniciar otro intento para mejorar tu puntaje. Los intentos
              anteriores quedan guardados en las métricas.
            </p>
            <button
              className="primary-button"
              type="button"
              onClick={iniciarNuevoIntento}
            >
              Iniciar nuevo intento
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
