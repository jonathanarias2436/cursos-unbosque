import { useEffect, useState, type FormEvent } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { rutaPublica } from "../utils/publica";

export function Login() {
  const { usuario, iniciarSesionSimulada } = useAuth();
  const ubicacion = useLocation();
  const [correo, setCorreo] = useState("");
  const [error, setError] = useState("");
  const tema =
    localStorage.getItem("sibelok-tema") === "claro" ? "claro" : "oscuro";

  useEffect(() => {
    document.documentElement.dataset.theme = tema;
  }, [tema]);

  if (usuario) {
    const destino =
      (ubicacion.state as { from?: string } | null)?.from || "/";
    return <Navigate to={destino} replace />;
  }

  const enviar = (evento: FormEvent) => {
    evento.preventDefault();
    setError(iniciarSesionSimulada(correo) || "");
  };

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <img
          className="login-logo"
          src={rutaPublica("/icon/logo_sebelok_movimi.gif")}
          alt="Sibelok"
        />
        <p className="eyebrow">Acceso institucional</p>
        <h1 id="login-title">Bienvenido a Universidad El Bosque</h1>
        <form onSubmit={enviar}>
          <label htmlFor="correo">Correo institucional</label>
          <input
            id="correo"
            type="email"
            autoComplete="username"
            placeholder="nombre@unbosque.edu.co"
            value={correo}
            onChange={(evento) => setCorreo(evento.target.value)}
            required
          />
          <button className="primary-button" type="submit">
            Continuar con Outlook
          </button>
        </form>
        <p className="login-error" role="status" aria-live="polite">
          {error}
        </p>
      </section>
    </main>
  );
}
