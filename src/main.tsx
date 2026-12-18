import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { LazyMotion } from "framer-motion";
import "./index.css";
import App from "./App";
import { startFaviconRadar } from "@/lib/favicon";

startFaviconRadar();

// Load framer-motion's animation features after first paint.
const loadFeatures = () => import("@/lib/features").then((mod) => mod.default);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LazyMotion features={loadFeatures} strict>
      <App />
    </LazyMotion>
  </StrictMode>,
);
