import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { FirebaseAppProvider } from "reactfire";
import { firebaseConfig } from "./config/firebase.ts";
import FiraBaseServices from "./config/firebase-services.tsx";
import { BrowserRouter } from "react-router";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FirebaseAppProvider firebaseConfig={firebaseConfig}>
      <FiraBaseServices>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </FiraBaseServices>
    </FirebaseAppProvider>
  </StrictMode>
);
