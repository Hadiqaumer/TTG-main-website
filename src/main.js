// main.js – Entry point – mounts <App/> into #root.
import { App } from "./App.js";
import { gN, p } from "./lib/vendor.js";
gN.createRoot(document.getElementById("root")).render(p.jsx(App, {}));
