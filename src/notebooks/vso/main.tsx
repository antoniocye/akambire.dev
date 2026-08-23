import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import VsoProofLab from "./VsoProofLab";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <VsoProofLab />
  </StrictMode>,
);
