import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { initAnalytics, trackEvent } from "./lib/analytics.js";

initAnalytics();

window.addEventListener("load", () => {
  trackEvent({
    category: "Session",
    action: "Pageview",
    label: document.title,
  });
});

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
