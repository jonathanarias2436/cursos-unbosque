import { useEffect, useState, type FormEvent } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { rutaPublica } from "../utils/publica";

export function Login() {
  const { usuario, iniciarSesionSimulada } = useAuth();
  const ubicacion = useLocation();
  const [correo, setCorreo] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = "claro";
  }, []);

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
      <div className="login-content">
        <section className="login-card" aria-labelledby="login-title">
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
        <div className="login-logo">
          <img
            className="login-logo-fallback"
            src={rutaPublica("/icon/sibelok_estatico.gif")}
            alt=""
          />
          <video
            className="login-logo-video"
            src={rutaPublica("/icon/lobo_sin_fondo.webm")}
            aria-label="Sibelok"
            autoPlay
            loop
            muted
            playsInline
          />
        </div>
      </div>
    </main>
  );
}
