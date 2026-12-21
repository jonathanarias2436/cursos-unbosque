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
  nombres: string;
  apellidos: string;
  area: string;
};

type AuthContextValue = {
  usuario: Usuario | null;
  iniciarSesionSimulada: (correo: string) => string | null;
  actualizarPerfil: (
    nombres: string,
    apellidos: string,
    area: string,
  ) => void;
  cerrarSesion: () => void;
};

const SESION_KEY = "sibelok-sesion";

const AuthContext = createContext<AuthContextValue | null>(null);

const leerSesion = (): Usuario | null => {
  try {
    const valor = localStorage.getItem(SESION_KEY);
    if (!valor) return null;

    const usuario = JSON.parse(valor) as Partial<Usuario>;
    if (!usuario.nombre || !usuario.correo) return null;

    const partesNombre = usuario.nombre.split(" ");
    return {
      nombre: usuario.nombre,
      correo: usuario.correo,
      nombres: usuario.nombres || partesNombre[0] || "",
      apellidos:
        usuario.apellidos || partesNombre.slice(1).join(" ") || "",
      area: usuario.area || "",
    };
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

      const nuevoUsuario = {
        nombre: nombre || "Usuario institucional",
        correo,
        nombres: nombre || "Usuario institucional",
        apellidos: "",
        area: "",
      };
      localStorage.setItem(SESION_KEY, JSON.stringify(nuevoUsuario));
      setUsuario(nuevoUsuario);
      return null;
    },
    [],
  );

  const actualizarPerfil = useCallback(
    (nombres: string, apellidos: string, area: string) => {
      setUsuario((actual) => {
        if (!actual) return null;

        const actualizado = {
          ...actual,
          nombres: nombres.trim(),
          apellidos: apellidos.trim(),
          area,
          nombre: `${nombres.trim()} ${apellidos.trim()}`.trim(),
        };
        localStorage.setItem(SESION_KEY, JSON.stringify(actualizado));
        return actualizado;
      });
    },
    [],
  );

  const cerrarSesion = useCallback(() => {
    localStorage.removeItem(SESION_KEY);
    setUsuario(null);
  }, []);

  const valor = useMemo(
    () => ({
      usuario,
      iniciarSesionSimulada,
      actualizarPerfil,
      cerrarSesion,
    }),
    [usuario, iniciarSesionSimulada, actualizarPerfil, cerrarSesion],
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
