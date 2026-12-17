import React from "react";
import ReactDOM from "react-dom/client";
import App from "./app/App";
import { loadContent } from "./lib/contentStore";
import "./styles/global.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

const root = ReactDOM.createRoot(rootElement);

loadContent().finally(() => {
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
});