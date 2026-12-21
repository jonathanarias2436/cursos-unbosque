import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

type LayoutProps = {
  children: ReactNode;
};

export function Layout({ children }: LayoutProps) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [colapsado, setColapsado] = useState(false);
  const [tema, setTema] = useState<"oscuro" | "claro">(() => {
    return (localStorage.getItem("sibelok-tema") as "oscuro" | "claro") ||
      "oscuro";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = tema;
    localStorage.setItem("sibelok-tema", tema);
  }, [tema]);

  const cerrarMenu = useCallback(() => setMenuAbierto(false), []);

  const alternarMenu = () => {
    if (window.innerWidth <= 900) {
      setMenuAbierto((actual) => !actual);
    } else {
      setColapsado((actual) => !actual);
    }
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#contenido-principal">
        Saltar al contenido principal
      </a>
      <Header
        menuAbierto={menuAbierto}
        alternarMenu={alternarMenu}
        tema={tema}
        alternarTema={() =>
          setTema((actual) => (actual === "oscuro" ? "claro" : "oscuro"))
        }
      />
      <Sidebar
        abierto={menuAbierto}
        colapsado={colapsado}
        cerrar={cerrarMenu}
      />
      <main id="contenido-principal" className={colapsado ? "expandido" : ""}>
        {children}
      </main>
    </div>
  );
}
