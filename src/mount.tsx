import { StrictMode, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "@fontsource/dela-gothic-one/latin.css";
import "@fontsource/dela-gothic-one/latin-ext.css";
import "@fontsource/m-plus-2/latin-500.css";
import "@fontsource/m-plus-2/latin-ext-500.css";
import "@fontsource/m-plus-2/latin-700.css";
import "@fontsource/m-plus-2/latin-ext-700.css";
import "./styles.css";

export const mount = (Page: ComponentType) =>
  createRoot(document.getElementById("root")!).render(<StrictMode><App><Page /></App></StrictMode>);
