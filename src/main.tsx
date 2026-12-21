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

function LoadError() {
  return (
    <div className="boot boot-error" role="alert">
      <div className="boot-logo">
        <img src="/favicon.png" alt="" />
      </div>
      <h1>We couldn't load the website</h1>
      <p>Please check your internet connection and try again.</p>
      <button className="boot-retry" onClick={() => window.location.reload()}>
        Try again
      </button>
    </div>
  );
}

loadContent()
  .then(() =>
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    ),
  )
  .catch(() => root.render(<LoadError />));