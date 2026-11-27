// pages/NotFound.js
import { Qt } from "../components/ui.js";
import { LN, p } from "../lib/vendor.js";
function NotFound() {
  return p.jsx("div", { className: "min-h-screen flex items-center justify-center bg-background", children: p.jsxs("div", { className: "text-center space-y-6 max-w-md px-4", children: [p.jsx("h1", { className: "text-9xl font-display font-bold text-primary", children: "404" }), p.jsx("h2", { className: "text-3xl font-bold text-foreground", children: "Page Not Found" }), p.jsx("p", { className: "text-muted-foreground text-lg", children: "The page you are looking for doesn't exist or has been moved." }), p.jsx("div", { className: "pt-4", children: p.jsx(LN, { href: "/", children: p.jsx(Qt, { variant: "gradient", size: "lg", children: "Return Home" }) }) })] }) });
}
export {
  NotFound
};
