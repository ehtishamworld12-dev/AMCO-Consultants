import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App, { getPageFromPath } from "./App.jsx";
import "./styles.css";

const rootElement = document.getElementById("root");
const app = <App pageId={getPageFromPath(window.location.pathname)} />;

if (import.meta.env.DEV) {
  createRoot(rootElement).render(app);
} else {
  hydrateRoot(rootElement, app);
}
