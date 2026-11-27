// layout/Navbar.js
import { Qt } from "../components/ui.js";
import { A, Ni, cM, gS, lt, ms, p } from "../lib/vendor.js";
const Kx = [{ name: "Home", href: "#home" }, { name: "About", href: "#about" }, { name: "Services", href: "/services" }, { name: "Packages", href: "#packages" }, { name: "Why Us", href: "#why-us" }, { name: "Testimonials", href: "#testimonials" }, { name: "Case Studies", href: "#case-studies" }, { name: "FAQ", href: "#faq" }, { name: "Contact", href: "/contact" }];
function Navbar() {
  const [e, t] = A.useState(false), [s, i] = A.useState(false), [r, l] = Ni(), u = r === "/" || r === "";
  A.useEffect(() => {
    const f = () => t(window.scrollY > 20);
    return window.addEventListener("scroll", f), () => window.removeEventListener("scroll", f);
  }, []), A.useEffect(() => {
    if (u) {
      const f = sessionStorage.getItem("scrollToSection");
      f && (sessionStorage.removeItem("scrollToSection"), setTimeout(() => {
        const m = document.getElementById(f);
        if (m) {
          const v = document.body.getBoundingClientRect().top, x = m.getBoundingClientRect().top - v - 80;
          window.scrollTo({ top: x, behavior: "smooth" });
        }
      }, 120));
    }
  }, [u]);
  const d = (f) => {
    if (i(false), f.startsWith("/")) {
      l(f);
      return;
    }
    const m = f.replace("#", "");
    if (u) {
      const y = document.getElementById(m);
      if (y) {
        const b = document.body.getBoundingClientRect().top, T = y.getBoundingClientRect().top - b - 80;
        window.scrollTo({ top: T, behavior: "smooth" });
      }
    } else sessionStorage.setItem("scrollToSection", m), l("/");
  };
  return p.jsxs("nav", { className: lt("fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out tt-light tt-nav", e ? "glass-nav-dark" : "bg-transparent"), children: [p.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: p.jsxs("div", { className: "flex justify-between items-center gap-3", children: [p.jsxs("div", { className: "flex items-center gap-2 sm:gap-3 cursor-pointer group shrink-0 min-w-0", onClick: () => d("#home"), children: [p.jsx("img", { src: "/images/Tech1.png", alt: "Tech Twist Logo", className: "h-9 sm:h-10 w-auto object-contain shrink-0", onError: (f) => {
    const m = f.target;
    m.src.includes("Tech1.png") || (m.src = "/images/Tech1.png");
  } }),
   p.jsxs("span", { className: "tt-brand font-display font-black text-xl sm:text-2xl tracking-tight block whitespace-nowrap", 
    children: ["Tech", p.jsx("span", { className: "tt-brand-accent", children: "Twist" })] })] }), p.jsxs("div", { className: "tt-nav-desktop items-center gap-2", children: [p.jsx("div", { className: "flex items-center gap-0.5 mr-3", children: Kx.map((f) => p.jsx("button", { onClick: () => d(f.href), className: "tt-nav-link text-sm font-semibold px-3 py-2 rounded-xl whitespace-nowrap transition-all duration-300", children: f.name }, f.name)) }), p.jsxs(Qt, { className: "tt-nav-cta rounded-xl px-5 py-5 font-bold shadow-lg btn-shine text-white border-0 text-sm", onClick: () => l("/contact"), children: [p.jsx(ms, { className: "mr-1.5 h-4 w-4" }), " Get Started"] })] }), p.jsx("div", { className: "tt-nav-toggle items-center shrink-0", children: p.jsx("button", { onClick: () => i(!s), "aria-label": "Toggle menu", "aria-expanded": s, className: "tt-nav-btn p-2 rounded-xl transition-colors", children: s ? p.jsx(gS, { size: 24 }) : p.jsx(cM, { size: 24 }) }) })] }) }), p.jsx("div", { className: lt("tt-nav-panel absolute top-full left-0 right-0 backdrop-blur-xl shadow-2xl origin-top", s ? "tt-open" : "tt-closed"), children: p.jsxs("div", { className: "px-4 sm:px-6 py-4 flex flex-col gap-1", children: [Kx.map((f) => p.jsx("button", { onClick: () => d(f.href), className: "tt-nav-link text-left text-base font-semibold py-3 px-4 rounded-xl transition-all duration-200", children: f.name }, f.name)), p.jsxs(Qt, { className: "tt-nav-cta w-full rounded-xl px-6 py-5 font-bold shadow-lg btn-shine text-white border-0 text-sm mt-3", onClick: () => l("/contact"), children: [p.jsx(ms, { className: "mr-1.5 h-4 w-4" }), " Get Started"] })] }) })] });
}
export {
  Navbar
};
