import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type Usuario = {
  nombre: string;
  correo: string;
};

type AuthContextValue = {
  usuario: Usuario | null;
  iniciarSesionSimulada: (correo: string) => string | null;
  cerrarSesion: () => void;
};

const SESION_KEY = "sibelok-sesion";

const AuthContext = createContext<AuthContextValue | null>(null);

const leerSesion = (): Usuario | null => {
  try {
    const valor = localStorage.getItem(SESION_KEY);
    return valor ? (JSON.parse(valor) as Usuario) : null;
  } catch {
    localStorage.removeItem(SESION_KEY);
    return null;
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(leerSesion);

  const iniciarSesionSimulada = useCallback(
    (correoIngresado: string): string | null => {
      const correo = correoIngresado.trim().toLowerCase();
      const correoInstitucional =
        /^[^\s@]+@unbosque\.edu\.co$/i.test(correo);

      if (!correoInstitucional) {
        localStorage.removeItem(SESION_KEY);
        setUsuario(null);
        return "Acceso denegado. Solo se permiten correos institucionales @unbosque.edu.co";
      }

      const nombre = correo
        .split("@")[0]
        .split(/[._-]/)
        .filter(Boolean)
        .map((parte) => parte.charAt(0).toUpperCase() + parte.slice(1))
        .join(" ");

      const nuevoUsuario = { nombre: nombre || "Usuario institucional", correo };
      localStorage.setItem(SESION_KEY, JSON.stringify(nuevoUsuario));
      setUsuario(nuevoUsuario);
      return null;
    },
    [],
  );

  const cerrarSesion = useCallback(() => {
    localStorage.removeItem(SESION_KEY);
    setUsuario(null);
  }, []);

  const valor = useMemo(
    () => ({ usuario, iniciarSesionSimulada, cerrarSesion }),
    [usuario, iniciarSesionSimulada, cerrarSesion],
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }
  return contexto;
}
