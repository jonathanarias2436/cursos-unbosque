import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { NavLink, useLocation } from "react-router-dom";
import { areas } from "../data/taxonomia";
import { useAuth } from "../auth/AuthContext";
import { crearRutaEntrada } from "../utils/rutas";
import { areasInstitucionales } from "../data/areasInstitucionales";

type SidebarProps = {
  abierto: boolean;
  colapsado: boolean;
  cerrar: () => void;
};

export function Sidebar({ abierto, colapsado, cerrar }: SidebarProps) {
  const { usuario, actualizarPerfil, cerrarSesion } = useAuth();
  const [consulta, setConsulta] = useState("");
  const [areasAbiertas, setAreasAbiertas] = useState<Set<string>>(
    () => new Set(areas.map((area) => area.id)),
  );
  const [categoriasAbiertas, setCategoriasAbiertas] = useState<Set<string>>(
    () => new Set(),
  );
  const inputRef = useRef<HTMLInputElement>(null);
  const ubicacion = useLocation();
  const [perfilAbierto, setPerfilAbierto] = useState(false);
  const [nombres, setNombres] = useState("");
  const [apellidos, setApellidos] = useState("");
  const [area, setArea] = useState("");

  useEffect(() => {
    const manejarTecla = (evento: KeyboardEvent) => {
      if (evento.key === "/" && document.activeElement !== inputRef.current) {
        evento.preventDefault();
        inputRef.current?.focus();
      }
      if (evento.key === "Escape") {
        if (perfilAbierto) {
          setPerfilAbierto(false);
        } else if (consulta) {
          setConsulta("");
        } else {
          cerrar();
        }
      }
    };

    window.addEventListener("keydown", manejarTecla);
    return () => window.removeEventListener("keydown", manejarTecla);
  }, [consulta, perfilAbierto, cerrar]);

  useEffect(() => {
    const areaActiva = areas.find((area) =>
      area.categorias.some((categoria) =>
        categoria.entradas.some(
          (entrada) =>
            ubicacion.pathname ===
            crearRutaEntrada(area.id, categoria.id, entrada.id),
        ),
      ),
    );

    if (areaActiva) {
      const categoriaActiva = areaActiva.categorias.find((categoria) =>
        categoria.entradas.some(
          (entrada) =>
            ubicacion.pathname ===
            crearRutaEntrada(areaActiva.id, categoria.id, entrada.id),
        ),
      );

      setAreasAbiertas((actual) => new Set(actual).add(areaActiva.id));
      if (categoriaActiva) {
        setCategoriasAbiertas(
          (actual) => new Set(actual).add(categoriaActiva.id),
        );
      }
    }
  }, [ubicacion.pathname]);

  useEffect(() => {
    if (window.innerWidth <= 900) {
      cerrar();
    }
  }, [ubicacion.pathname, cerrar]);

  const resultados = useMemo(() => {
    const texto = consulta.trim().toLowerCase();
    if (!texto) return [];

    return areas.flatMap((area) =>
      area.categorias.flatMap((categoria) =>
        categoria.entradas
          .filter((entrada) =>
            `${area.titulo} ${categoria.titulo} ${entrada.titulo}`
              .toLowerCase()
              .includes(texto),
          )
          .map((entrada) => ({
            area,
            categoria,
            entrada,
            ruta: crearRutaEntrada(area.id, categoria.id, entrada.id),
          })),
      ),
    );
  }, [consulta]);

  useEffect(() => {
    if (!consulta.trim()) {
      return;
    }

    setAreasAbiertas(
      (actual) =>
        new Set([
          ...actual,
          ...resultados.map((resultado) => resultado.area.id),
        ]),
    );
    setCategoriasAbiertas(
      (actual) =>
        new Set([
          ...actual,
          ...resultados.map((resultado) => resultado.categoria.id),
        ]),
    );
  }, [consulta, resultados]);

  const alternarArea = (areaId: string) => {
    setAreasAbiertas((actual) => {
      const siguiente = new Set(actual);
      if (siguiente.has(areaId)) {
        siguiente.delete(areaId);
      } else {
        siguiente.add(areaId);
      }
      return siguiente;
    });
  };

  const alternarCategoria = (categoriaId: string) => {
    setCategoriasAbiertas((actual) => {
      const siguiente = new Set(actual);
      if (siguiente.has(categoriaId)) {
        siguiente.delete(categoriaId);
      } else {
        siguiente.add(categoriaId);
      }
      return siguiente;
    });
  };

  const abrirPerfil = () => {
    setNombres(usuario?.nombres || "");
    setApellidos(usuario?.apellidos || "");
    setArea(usuario?.area || "");
    setPerfilAbierto(true);
  };

  const guardarPerfil = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    actualizarPerfil(nombres, apellidos, area);
    setPerfilAbierto(false);
  };

  return (
    <>
      <button
        className={`sidebar-backdrop ${abierto ? "visible" : ""}`}
        type="button"
        aria-label="Cerrar menú"
        onClick={cerrar}
        tabIndex={abierto ? 0 : -1}
      />
      <aside
        id="sidebar"
        className={`sidebar ${abierto ? "abierto" : ""} ${
          colapsado ? "colapsado" : ""
        }`}
        aria-label="Navegación del aplicativo"
      >
        <div className="sidebar-search">
          <label htmlFor="busqueda-sidebar">Buscar en el menú</label>
          <input
            ref={inputRef}
            id="busqueda-sidebar"
            type="search"
            placeholder="Buscar..."
            value={consulta}
            onChange={(evento) => setConsulta(evento.target.value)}
          />
          <span aria-live="polite" className="search-status">
            {consulta && `${resultados.length} resultado(s)`}
          </span>
        </div>

        <nav className="taxonomy" aria-label="Áreas y categorías">
          {areas.map((area) => (
            <section className="area" key={area.id}>
              <button
                className="area-title"
                type="button"
                aria-expanded={areasAbiertas.has(area.id)}
                aria-controls={`area-${area.id}`}
                onClick={() => alternarArea(area.id)}
              >
                <span
                  className="area-dot"
                  style={{ backgroundColor: area.color }}
                  aria-hidden="true"
                />
                <span>{area.titulo}</span>
                <span className="accordion-icon" aria-hidden="true">
                  {areasAbiertas.has(area.id) ? "−" : "+"}
                </span>
              </button>
              <div
                id={`area-${area.id}`}
                aria-hidden={!areasAbiertas.has(area.id)}
                className={`area-content ${
                  areasAbiertas.has(area.id) ? "visible" : ""
                }`}
              >
                {area.categorias.map((categoria) => {
                  const categoriaAbierta = categoriasAbiertas.has(categoria.id);

                  return (
                    <div className="category" key={categoria.id}>
                      <button
                        className="category-title"
                        type="button"
                        aria-expanded={categoriaAbierta}
                        aria-controls={`categoria-${categoria.id}`}
                        onClick={() => alternarCategoria(categoria.id)}
                      >
                        <span>{categoria.titulo}</span>
                        <span className="accordion-icon" aria-hidden="true">
                          {categoriaAbierta ? "−" : "+"}
                        </span>
                      </button>
                      <div
                        id={`categoria-${categoria.id}`}
                        aria-hidden={!categoriaAbierta}
                        className={`entries ${
                          categoriaAbierta ? "visible" : ""
                        }`}
                      >
                        {categoria.entradas.map((entrada) => {
                          const ruta = crearRutaEntrada(
                            area.id,
                            categoria.id,
                            entrada.id,
                          );
                          const coincide =
                            !consulta ||
                            resultados.some(
                              (resultado) => resultado.ruta === ruta,
                            );

                          return coincide ? (
                            <NavLink
                              key={entrada.id}
                              to={ruta}
                              className={({ isActive }) =>
                                isActive ? "entry active" : "entry"
                              }
                              aria-current={
                                ubicacion.pathname === ruta
                                  ? "page"
                                  : undefined
                              }
                            >
                              {entrada.titulo}
                            </NavLink>
                          ) : null;
                        })}
              </div>
                    </div>
                  );
                })}
                  </div>
            </section>
          ))}
        </nav>
        {usuario && (
          <div className="sidebar-session">
            <div className="sidebar-profile">
              <span>Perfil de usuario</span>
              <strong>{usuario.nombre}</strong>
              <small>{usuario.area || "Área no seleccionada"}</small>
            </div>
            <button
              className="sidebar-profile-button"
              type="button"
              onClick={abrirPerfil}
            >
              Editar perfil
            </button>
            <button
              className="sidebar-logout"
              type="button"
              onClick={cerrarSesion}
            >
              Cerrar sesión
            </button>
          </div>
        )}
      </aside>
      {perfilAbierto && (
        <div className="profile-overlay" role="presentation">
          <section
            className="profile-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-title"
          >
            <div className="profile-dialog-header">
              <div>
                <p className="eyebrow">Información personal</p>
                <h2 id="profile-title">Editar perfil</h2>
              </div>
              <button
                type="button"
                aria-label="Cerrar perfil"
                onClick={() => setPerfilAbierto(false)}
              >
                ×
              </button>
            </div>
            <form onSubmit={guardarPerfil}>
              <label htmlFor="perfil-nombres">Nombre(s)</label>
              <input
                id="perfil-nombres"
                type="text"
                value={nombres}
                onChange={(evento) => setNombres(evento.target.value)}
                required
              />
              <label htmlFor="perfil-apellidos">Apellido(s)</label>
              <input
                id="perfil-apellidos"
                type="text"
                value={apellidos}
                onChange={(evento) => setApellidos(evento.target.value)}
                required
              />
              <label htmlFor="perfil-area">Área a la que pertenece</label>
              <select
                id="perfil-area"
                value={area}
                onChange={(evento) => setArea(evento.target.value)}
                required
              >
                <option value="">Seleccione un área</option>
                {areasInstitucionales.map((nombreArea) => (
                  <option key={nombreArea} value={nombreArea}>
                    {nombreArea}
                  </option>
                ))}
              </select>
              <div className="profile-actions">
                <button
                  className="profile-cancel"
                  type="button"
                  onClick={() => setPerfilAbierto(false)}
                >
                  Cancelar
                </button>
                <button className="profile-save" type="submit">
                  Guardar perfil
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
