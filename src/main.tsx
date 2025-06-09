import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "./styles/index.css";
import { AuthContextComponent } from "./contexts/AuthContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthContextComponent>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AuthContextComponent>
  </StrictMode>
);
