import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { registerWebMCPTools } from "./lib/webmcp";

registerWebMCPTools();
document.getElementById("seo-content")?.remove();
createRoot(document.getElementById("root")!).render(<App />);
