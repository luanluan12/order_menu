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

const reloadWithFreshAppShell = () => {
  if (sessionStorage.getItem(chunkReloadKey)) return;

  sessionStorage.setItem(chunkReloadKey, "1");
  const url = new URL(window.location.href);
  url.searchParams.set("__app_refresh", Date.now().toString());
  window.location.replace(url);
};

window.addEventListener("vite:preloadError", (event) => {
  event.preventDefault();
  reloadWithFreshAppShell();
});

window.setTimeout(() => sessionStorage.removeItem(chunkReloadKey), 15000);

const currentEntryAsset = new URL(import.meta.url).pathname;

const checkForUpdatedApp = async () => {
  try {
    const response = await fetch(`/?__app_version=${Date.now()}`, {
      cache: "no-store",
    });
    if (!response.ok) return;

    const html = await response.text();
    const script = html.match(/<script\b[^>]*\bsrc=["']([^"']+)["']/i);
    if (!script) return;

    const latestEntryAsset = new URL(script[1], window.location.origin).pathname;
    if (latestEntryAsset !== currentEntryAsset) reloadWithFreshAppShell();
  } catch {
    // Keep the current app usable when the version check cannot reach the server.
  }
};

window.setInterval(checkForUpdatedApp, 30000);

ReactDOM.createRoot(document.getElementById("root")).render(

  <BrowserRouter>

    <AuthProvider>

      <App />

    </AuthProvider>

  </BrowserRouter>

);
