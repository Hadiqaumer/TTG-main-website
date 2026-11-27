// sections/NotFound.js  (404 page)
import { Ni, _e, ge, p } from "../lib/vendor.js";

const NF_CSS = `
.nf-wrap{
  position:relative;overflow:hidden;
  min-height:100vh;box-sizing:border-box;
  display:flex;align-items:center;justify-content:center;
  padding:110px 16px 48px;
  background:linear-gradient(135deg,#dff3e9 0%,#e8e0f7 55%,#fdebe3 100%)
}
.nf-grid{
  position:absolute;inset:0;pointer-events:none;opacity:.5;
  background-image:linear-gradient(rgba(22,28,91,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(22,28,91,.05) 1px,transparent 1px);
  background-size:40px 40px;
  -webkit-mask-image:radial-gradient(70% 70% at 50% 45%,#000 30%,transparent 100%);
  mask-image:radial-gradient(70% 70% at 50% 45%,#000 30%,transparent 100%)
}
.nf-card{
  position:relative;z-index:1;width:100%;max-width:640px;text-align:center;
  padding:40px 24px;border-radius:32px;box-sizing:border-box;
  background:rgba(255,255,255,.6);border:1px solid rgba(255,255,255,.9);
  -webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);
  box-shadow:0 1px 2px rgba(22,28,91,.05),0 30px 60px -20px rgba(139,92,208,.35)
}
@media (min-width:640px){.nf-card{padding:56px 48px}}
.nf-code{
  margin:0;font-weight:900;line-height:1;letter-spacing:-0.04em;
  font-size:clamp(84px,22vw,160px);
  background:linear-gradient(135deg,#8B5CD0 0%,#2F63B8 55%,#2F8A5D 100%);
  -webkit-background-clip:text;background-clip:text;
  -webkit-text-fill-color:transparent;color:transparent;
  animation:nf-float 4s ease-in-out infinite
}
@keyframes nf-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.nf-title{margin:12px 0 0;font-size:clamp(22px,4vw,30px);font-weight:800;color:#161C5B;line-height:1.2}
.nf-text{margin:10px auto 0;max-width:440px;font-size:15px;line-height:1.6;color:#454B7A}
.nf-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:26px}
.nf-btn{
  display:inline-flex;align-items:center;justify-content:center;gap:8px;
  height:48px;padding:0 24px;border-radius:14px;border:0;cursor:pointer;
  font:inherit;font-size:14px;font-weight:700;text-decoration:none;
  transition:transform .2s ease,box-shadow .2s ease
}
.nf-btn:hover{transform:translateY(-2px)}
.nf-btn:focus-visible{outline:3px solid #8B5CD0;outline-offset:3px}
.nf-primary{background:#161C5B;color:#fff;box-shadow:0 10px 22px -8px rgba(22,28,91,.55)}
.nf-secondary{background:#fff;color:#6D3FBF;border:1.5px solid #CFC0F0}
.nf-links{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:22px}
.nf-link{
  padding:6px 14px;border-radius:999px;font-size:12.5px;font-weight:700;
  background:#E6DDF8;color:#6D3FBF;border:1px solid #C9B8EE;cursor:pointer;font-family:inherit;
  transition:transform .2s ease
}
.nf-link:hover{transform:translateY(-2px)}
@media (prefers-reduced-motion:reduce){.nf-code{animation:none}.nf-btn,.nf-link{transition:none}}
`;

const QUICK_LINKS = [
  { label: "Services", id: "services" },
  { label: "Packages", id: "packages" },
  { label: "Case Studies", id: "case-studies" },
  { label: "FAQ", id: "faq" }
];

function NotFound() {
  const [, navigate] = Ni();

  // Tell search engines not to index the 404 page, and set a clear title.
  ge.useEffect(() => {
    const oldTitle = document.title;
    document.title = "Page Not Found | Tech Twist Global";

    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);

    return () => {
      document.title = oldTitle;
      meta.remove();
    };
  }, []);

  // Go to the home page, then scroll to a section once it has rendered.
  const goToSection = (id) => {
    navigate("/");
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 250);
  };

  return p.jsxs("section", {
    className: "nf-wrap",
    children: [
      p.jsx("style", { children: NF_CSS }),
      p.jsx("div", { className: "nf-grid", "aria-hidden": "true" }),

      p.jsxs(_e.div, {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5 },
        className: "nf-card",
        role: "alert",
        children: [
          p.jsx("p", { className: "nf-code", "aria-hidden": "true", children: "404" }),
          p.jsx("h1", { className: "nf-title", children: "Page not found" }),
          p.jsx("p", {
            className: "nf-text",
            children: "Sorry, the page you are looking for does not exist or may have been moved. Let's get you back on track."
          }),

          p.jsxs("div", {
            className: "nf-actions",
            children: [
              p.jsx("button", {
                type: "button",
                className: "nf-btn nf-primary",
                onClick: () => navigate("/"),
                children: "← Back to Home"
              }),
              p.jsx("a", {
                className: "nf-btn nf-secondary",
                href: "tel:04234551791",
                children: "Call 042-34551791"
              })
            ]
          }),

          p.jsx("div", {
            className: "nf-links",
            children: QUICK_LINKS.map((l) =>
              p.jsx("button", {
                type: "button",
                className: "nf-link",
                onClick: () => goToSection(l.id),
                children: l.label
              }, l.id)
            )
          })
        ]
      })
    ]
  });
}

export { NotFound };