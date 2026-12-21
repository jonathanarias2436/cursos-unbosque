import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./auth/AuthContext";
import "./styles.css";

const redirect = new URLSearchParams(window.location.search).get("redirect");

if (redirect) {
  window.history.replaceState(
    null,
    "",
    `${import.meta.env.BASE_URL}${redirect.replace(/^\/+/, "")}`,
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
