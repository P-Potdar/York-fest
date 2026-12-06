import { createRoot } from "react-dom/client";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
