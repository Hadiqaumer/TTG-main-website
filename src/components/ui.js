// components/ui.js – Shared UI building blocks used by more than one section/page (e.g. Button, class-name helper, Card).
import { A, Qw, lt, p } from "../lib/vendor.js";
const Dk = A.forwardRef(({ className: e, ...t }, s) => p.jsx(Qw, { ref: s, className: lt("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive", e), ...t }));
Dk.displayName = Qw.displayName;
const y4 = { default: "bg-primary text-primary-foreground shadow hover:bg-primary/90", destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90", outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground", secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80", ghost: "hover:bg-accent hover:text-accent-foreground", link: "text-primary underline-offset-4 hover:underline", gradient: "bg-gradient-to-r from-primary to-blue-500 text-white shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300 border-0" }, v4 = { default: "h-12 px-6 py-3", sm: "h-9 rounded-md px-3 text-sm", lg: "h-14 rounded-lg px-8 text-lg font-medium", icon: "h-10 w-10" };
function x4(e = {}) {
  const { variant: t = "default", size: s = "default", className: i = "" } = e;
  return lt("inline-flex items-center justify-center whitespace-nowrap rounded-xl font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50", y4[t], v4[s], i);
}
const Qt = A.forwardRef(({ className: e, variant: t = "default", size: s = "default", ...i }, r) => p.jsx("button", { className: x4({ variant: t, size: s, className: e }), ref: r, ...i }));
Qt.displayName = "Button";
const qV = A.forwardRef(({ className: e, ...t }, s) => p.jsx("div", { ref: s, className: lt("flex items-center p-6 pt-0", e), ...t }));
qV.displayName = "CardFooter";
export {
  Qt
};
