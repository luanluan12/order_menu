import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";

import { AuthProvider } from "./context/AuthContext";

import "./index.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";

import "./i18n";

const chunkReloadKey = "eoc-menu:chunk-reload";

window.addEventListener("vite:preloadError", (event) => {
  event.preventDefault();

  if (sessionStorage.getItem(chunkReloadKey)) return;

  sessionStorage.setItem(chunkReloadKey, "1");
  window.location.reload();
});

window.setTimeout(() => sessionStorage.removeItem(chunkReloadKey), 15000);

ReactDOM.createRoot(document.getElementById("root")).render(

  <BrowserRouter>

    <AuthProvider>

      <App />

    </AuthProvider>

  </BrowserRouter>

);
