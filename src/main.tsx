import "./index.css";
import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource/michroma/latin-400.css";
import "@fontsource-variable/inter/wght.css";
import "./styles/theme-polish.css";
import { BrowserRouter } from "react-router-dom";

import App from "@/App";
import { routerBasename } from "@/lib/router-basename";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter basename={routerBasename(import.meta.env.BASE_URL)}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
