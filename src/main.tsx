import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "@fontsource/anton/latin.css";
import "@fontsource/anton/latin-ext.css";
import "@fontsource/montserrat-alternates/latin-500.css";
import "@fontsource/montserrat-alternates/latin-ext-500.css";
import "@fontsource/montserrat-alternates/latin-600.css";
import "@fontsource/montserrat-alternates/latin-ext-600.css";
import "@fontsource/montserrat-alternates/latin-700.css";
import "@fontsource/montserrat-alternates/latin-ext-700.css";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
