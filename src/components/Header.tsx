import { useAuth } from "../auth/AuthContext";
import { rutaPublica } from "../utils/publica";

type HeaderProps = {
  menuAbierto: boolean;
  alternarMenu: () => void;
  tema: "oscuro" | "claro";
  alternarTema: () => void;
};

export function Header({
  menuAbierto,
  alternarMenu,
  tema,
  alternarTema,
}: HeaderProps) {
  const { usuario } = useAuth();

  return (
    <header className="header">
      <button
        className="icon-button menu-button"
        type="button"
        aria-label={menuAbierto ? "Ocultar menú" : "Mostrar menú"}
        aria-expanded={menuAbierto}
        onClick={alternarMenu}
      >
        <span aria-hidden="true">☰</span>
      </button>

      <a
        className="brand"
        href={import.meta.env.BASE_URL}
        aria-label="Ir al inicio de Universidad El Bosque"
      >
        <img src={rutaPublica("/icon/sibelok-fondo-blanco.png")} alt="" />
        <span>Universidad El Bosque</span>
      </a>

      <nav className="header-actions" aria-label="Acciones principales">
        {usuario && (
          <div className="usuario">
            <span className="usuario-nombre">{usuario.nombre}</span>
            <span className="usuario-correo">{usuario.correo}</span>
          </div>
        )}
        <button
          className="icon-button"
          type="button"
          aria-label={`Cambiar a tema ${tema === "oscuro" ? "claro" : "oscuro"}`}
          onClick={alternarTema}
        >
          <span aria-hidden="true">{tema === "oscuro" ? "☀" : "☾"}</span>
        </button>
      </nav>
    </header>
  );
}
