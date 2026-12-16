import { Analytics } from "@vercel/analytics/react";
import { StrictMode, useState, useCallback } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";

import App from "./App.jsx";
import Intro from "./intro.jsx";

function Portfolio() {
  const [showIntro, setShowIntro] = useState(true);

  const finishIntro = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <>
      {showIntro ? (
        <Intro onComplete={finishIntro} />
      ) : (
        <App />
      )}
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Portfolio />
    <Analytics />
  </StrictMode>
);