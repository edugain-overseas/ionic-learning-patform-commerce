import { createRoot } from "react-dom/client";
import { defineCustomElements } from "@ionic/pwa-elements/loader";
import { initAnalytics } from "./utils/initAnalytics";
import App from "./App";

initAnalytics();

const container = document.getElementById("root");
const root = createRoot(container!);
root.render(<App />);

defineCustomElements(window);
