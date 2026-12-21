import { Link, useParams } from "react-router-dom";
import { areas } from "../data/taxonomia";
import { ModuloEstudio } from "../components/ModuloEstudio";
import { useAuth } from "../auth/AuthContext";
import { obtenerMejorPuntaje } from "../utils/progreso";
import {
  crearRutaArea,
  crearRutaCategoria,
  crearRutaEntrada,
  encontrarCategoria,
  encontrarEntrada,
} from "../utils/rutas";
import { rutaPublica } from "../utils/publica";

export function ModulePage() {
  const { usuario } = useAuth();
  const parametros = useParams();
  const esInicio = !parametros.area;

  if (esInicio) {
    return (
      <div className="content-page">
        <nav className="breadcrumbs" aria-label="Migas de pan">
          <span>Inicio</span>
        </nav>
        <header className="page-header">
          <p className="eyebrow">Contenido institucional</p>
          <h1>Áreas de conocimiento</h1>
        </header>
        <section className="content-card">
          <div className="card-accent" />
          <div className="category-cards">
            {areas.map((area) => (
              <Link
                className="category-card category-card-with-icon category-card-category"
                key={area.id}
                to={crearRutaArea(area.id)}
              >
                <img
                  className="card-icon"
                  src={rutaPublica("/icon/recursos-humanos.gif")}
                  aria-hidden="true"
                  alt=""
                />
                <strong>{area.titulo}</strong>
                <span>Ver {area.categorias.length} categorías</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (parametros.area && !parametros.categoria) {
    const area = areas.find((item) => item.id === parametros.area);

    if (!area) {
      return (
        <div className="content-page">
          <h1>Contenido no encontrado</h1>
          <p>El área solicitada no existe en la taxonomía actual.</p>
        </div>
      );
    }

    return (
      <div className="content-page">
        <nav className="breadcrumbs" aria-label="Migas de pan">
          <Link className="breadcrumb-link" to="/">
            Inicio
          </Link>
          <span aria-hidden="true">/</span>
          <Link className="breadcrumb-link" to={crearRutaArea(area.id)}>
            {area.titulo}
          </Link>
        </nav>
        <header className="page-header">
          <p className="eyebrow">Área de conocimiento</p>
          <h1>{area.titulo}</h1>
        </header>
        <section className="content-card">
          <div className="card-accent" />
          <h2>Categorías</h2>
          <div className="category-cards">
            {area.categorias.map((categoria) => {
              const documentosEvaluados = categoria.entradas.filter(
                (entrada) => {
                  if (!entrada.modulo) return false;

                  const mejorPuntaje = obtenerMejorPuntaje(
                    usuario?.correo || "usuario",
                    entrada.id,
                    entrada.modulo.preguntas.length,
                  );
                  return mejorPuntaje !== null && mejorPuntaje >= 80;
                },
              ).length;
              const documentosPendientes =
                categoria.entradas.length - documentosEvaluados;

              return (
                <Link
                  className="category-card category-card-with-icon"
                  key={categoria.id}
                  to={crearRutaCategoria(area.id, categoria.id)}
                >
                  <img
                    className="card-icon"
                    src={categoria.icono}
                    aria-hidden="true"
                    alt=""
                  />
                  <strong>{categoria.titulo}</strong>
                  <span>
                    Documentos evaluados: {documentosEvaluados}
                    <br />
                    Documentos por evaluar: {documentosPendientes}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  if (parametros.area && parametros.categoria && !parametros.entrada) {
    const categoriaEncontrada = encontrarCategoria(
      parametros.area,
      parametros.categoria,
    );

    if (!categoriaEncontrada) {
      return (
        <div className="content-page">
          <h1>Contenido no encontrado</h1>
          <p>La categoría solicitada no existe en la taxonomía actual.</p>
        </div>
      );
    }

    const { area, categoria } = categoriaEncontrada;

    return (
      <div className="content-page">
        <nav className="breadcrumbs" aria-label="Migas de pan">
          <Link className="breadcrumb-link" to="/">
            Inicio
          </Link>
          <span aria-hidden="true">/</span>
          <Link className="breadcrumb-link" to={crearRutaArea(area.id)}>
            {area.titulo}
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            className="breadcrumb-link"
            to={crearRutaCategoria(area.id, categoria.id)}
          >
            {categoria.titulo}
          </Link>
        </nav>
        <header className="page-header">
          <p className="eyebrow">{area.titulo}</p>
          <h1>{categoria.titulo}</h1>
        </header>
        <section className="content-card">
          <div className="card-accent" />
          <h2>Documentos</h2>
          <div className="category-cards">
            {categoria.entradas.map((entrada) => {
              const mejorPuntaje = entrada.modulo
                ? obtenerMejorPuntaje(
                  usuario?.correo || "usuario",
                  entrada.id,
                  entrada.modulo.preguntas.length,
                )
                : null;
              const iconoDocumento =
                mejorPuntaje !== null && mejorPuntaje >= 80
                  ? rutaPublica("/icon/verificado.gif")
                  : rutaPublica("/icon/tareas.gif");

              return (
                <Link
                  className="category-card category-card-with-icon"
                  key={entrada.id}
                  to={crearRutaEntrada(area.id, categoria.id, entrada.id)}
                >
                  <img
                    className="card-icon"
                    src={iconoDocumento}
                    aria-hidden="true"
                    alt=""
                  />
                  <strong>{entrada.titulo}</strong>
                  <span>Ver documento</span>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  const resultado = encontrarEntrada(
    parametros.area || "",
    parametros.categoria || "",
    parametros.entrada || "",
  );

  if (!resultado) {
    return (
      <div className="content-page">
        <h1>Contenido no encontrado</h1>
        <p>La ruta solicitada no existe en la taxonomía actual.</p>
      </div>
    );
  }

  const { area, categoria, entrada } = resultado;
  const configuracionModulo = entrada.modulo;

  return (
    <div className="content-page">
      <nav className="breadcrumbs" aria-label="Migas de pan">
        <Link className="breadcrumb-link" to="/">
          Inicio
        </Link>
        <span aria-hidden="true">/</span>
        <Link className="breadcrumb-link" to={crearRutaArea(area.id)}>
          {area.titulo}
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          className="breadcrumb-link"
          to={crearRutaCategoria(area.id, categoria.id)}
        >
          {categoria.titulo}
        </Link>
      </nav>
      <header className="page-header">
        <p className="eyebrow">{categoria.titulo}</p>
        <h1>{entrada.titulo}</h1>
      </header>
      {configuracionModulo ? (
        <ModuloEstudio
          moduleId={entrada.id}
          documentoPdf={entrada.documentoPdf}
          videoMp4={entrada.videoMp4}
          configuracion={configuracionModulo}
        />
      ) : (
      <section className="content-card">
        <div className="card-accent" />
        <h2>Información principal</h2>
        <p>
          Este espacio está preparado para presentar el documento o artículo
          seleccionado. Cuando el contenido definitivo esté disponible, podrá
          añadirse sin cambiar la estructura de navegación.
        </p>
        <div className="content-grid">
          <article>
            <h3>Propósito</h3>
            <p>
              Orientar la consulta y facilitar el acceso a información
              institucional de Talento Humano.
            </p>
          </article>
          <article>
            <h3>Estado</h3>
            <p>Contenido provisional pendiente de actualización.</p>
          </article>
        </div>
      </section>
      )}
    </div>
  );
}
