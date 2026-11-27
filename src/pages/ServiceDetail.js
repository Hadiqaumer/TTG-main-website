// pages/ServiceDetail.js  -> route: /services/:slug
import { SEO } from "../components/SEO.js";
import { Footer } from "../layout/Footer.js";
import { Navbar } from "../layout/Navbar.js";
import { SERVICE_DETAILS } from "../data/serviceDetails.js";
import { A, Ni, p } from "../lib/vendor.js";
import { NotFound } from "./NotFound.js";

const WA = "923123308055";
const PHONE = "+92-42-34551791";
const EMAIL = "admin@techtwistglobal.com";
const PAL = [["#e8e0f7", "#6d3fbf"], ["#e3ecfb", "#2f63b8"], ["#dff3e9", "#1f6b45"], ["#fdebe3", "#8f4220"]];
const STATS = [["5000+", "Customers served"], ["4+", "Years experience"], ["99%", "Satisfaction rate"], ["24/7", "Support"]];

// Scoped styles (sv-*) so nothing leaks into the rest of the site. Compact spacing.
const CSS = `
.sv{--p:#8b5fcf;--pd:#7347b8;--ink:#1b1f64;--mu:#4a4f86;--ln:#e8e0f7;--soft:#f3effc;color:var(--ink);background:#fff;overflow-x:hidden}
.sv *{box-sizing:border-box}
.sv-w{max-width:1200px;margin:0 auto;padding:0 20px}
.sv h1,.sv h2,.sv h3{margin:0;font-weight:800;letter-spacing:-.025em;line-height:1.15}
.sv p{margin:0}.sv a{text-decoration:none;color:inherit}
.sv-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 20px;border-radius:12px;font:700 14.5px/1 inherit;border:0;cursor:pointer;transition:background .2s,transform .2s}
.sv-b1{background:var(--p);color:#fff;box-shadow:0 8px 20px -10px rgba(139,95,207,.9)}.sv-b1:hover{background:var(--pd);transform:translateY(-1px)}
.sv-b2{background:#fff;color:var(--pd);border:1.5px solid #dccff3}.sv-b2:hover{background:var(--soft)}
.sv-kick{display:inline-block;padding:5px 12px;border-radius:99px;background:#e8e0f7;color:#6d3fbf;font-size:11.5px;font-weight:800;letter-spacing:.08em}
.sv-tg{display:inline-flex;gap:8px;align-items:center;padding:6px 13px;border-radius:99px;border:1px solid #dccff3;background:rgba(255,255,255,.85);color:var(--pd);font-size:13px;font-weight:600}
.sv-dot{width:8px;height:8px;border-radius:50%;background:#22c55e;display:inline-block}
.sv-card{background:#fff;border:1px solid var(--ln);border-radius:18px;padding:20px;box-shadow:0 10px 26px -20px rgba(139,95,207,.6)}
.sv-hero{position:relative;overflow:hidden;padding:104px 0 70px;background:linear-gradient(135deg,#dff3e9 0%,#e8e0f7 55%,#fdebe3 100%)}
.sv-hero:before{content:"";position:absolute;top:0;left:25%;width:400px;height:400px;border-radius:50%;opacity:.18;background:radial-gradient(circle,#8b5fcf,transparent 70%);pointer-events:none}
.sv-hero .sv-w{position:relative;z-index:1}
.sv-crumb{font-size:13.5px;color:var(--mu);margin-bottom:18px}.sv-crumb a:hover{color:var(--p)}.sv-crumb b{color:var(--ink)}
.sv-hg{display:flex;flex-wrap:wrap;gap:32px;align-items:center}
.sv-hg>.t{flex:1 1 440px}.sv-hg>.v{flex:1 1 360px;max-width:500px;margin:0 auto;position:relative}
.sv-hero h1{font-size:clamp(30px,4.4vw,50px);margin:14px 0 12px}.sv-hero h1 em{font-style:normal;color:var(--p)}
.sv .sv-lead{font-size:16.5px;line-height:1.65;color:var(--mu);max-width:540px;margin-bottom:18px}
.sv-row{display:flex;flex-wrap:wrap;gap:10px}
.sv-shot{border-radius:24px;padding:6px;background:#fff;border:1px solid var(--ln);box-shadow:0 26px 50px -28px rgba(139,95,207,.5)}
.sv-shot img{display:block;border-radius:18px;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover}
.sv-fl{position:absolute;font-weight:800;font-size:12.5px;padding:8px 12px;border-radius:12px;box-shadow:0 12px 24px -14px rgba(27,31,100,.35)}
.sv-f1{right:-6px;top:-14px;background:#d5eedf;color:#1f6b45}.sv-f2{left:-6px;bottom:-14px;background:#ffe3d6;color:#8f4220}
.sv-stats{margin-top:-40px;position:relative;z-index:2}
.sv-stats .sv-card{display:flex;flex-wrap:wrap;padding:14px 8px;box-shadow:0 24px 50px -32px rgba(27,31,100,.3)}
.sv-stats .s{flex:1 1 150px;text-align:center;padding:6px}.sv-stats b{display:block;font-size:28px;font-weight:900;color:var(--p);line-height:1.2}.sv-stats span{font-size:13px;font-weight:600;color:var(--mu)}
.sv-body{display:flex;flex-wrap:wrap;gap:28px;align-items:flex-start;padding-bottom:8px}
.sv-main{flex:1 1 600px;min-width:0}
.sv-sec{padding-top:36px}
.sv-sec h2{font-size:clamp(23px,3vw,32px);margin:10px 0 14px}
.sv-pl{font-size:16px;line-height:1.7;color:var(--mu);margin-bottom:8px!important}
.sv-two{display:flex;flex-wrap:wrap;gap:14px;margin-top:12px}.sv-two .sv-card{flex:1 1 280px}
.sv-two h3{font-size:19px;margin:10px 0 6px}.sv-two p{font-size:14.5px;line-height:1.6;color:var(--mu)}
.sv-ul{display:grid;gap:8px;margin-top:14px}.sv-ul div{display:flex;gap:10px;align-items:center;font-weight:600;font-size:14.5px}
.sv-ck{width:22px;height:22px;border-radius:7px;background:var(--p);display:grid;place-items:center;flex:none}
.sv-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}
.sv-tile{border-radius:18px;padding:16px 18px;display:flex;flex-direction:column;gap:5px}.sv-tile i{font-style:normal;font-size:11.5px;font-weight:800;letter-spacing:.08em}.sv-tile b{font-size:16.5px}.sv-tile span{color:#3d4277;line-height:1.55;font-size:14px}
.sv-chips{display:flex;flex-wrap:wrap;gap:8px}.sv-chip{padding:8px 14px;border-radius:99px;background:var(--soft);border:1px solid #dccff3;font-size:13.5px;font-weight:600}
.sv-why{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.sv-why .sv-card{padding:16px 18px}.sv-why b{font-size:16px}.sv-why p{margin-top:5px;font-size:14px;line-height:1.55;color:var(--mu)}
.sv-steps{position:relative;display:grid}.sv-steps:before{content:"";position:absolute;left:17px;top:18px;bottom:18px;width:2px;background:#dccff3}
.sv-st{display:flex;gap:16px;padding-bottom:16px;position:relative}.sv-st:last-child{padding-bottom:0}
.sv-ic{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;background:linear-gradient(135deg,#8b5fcf,#6366f1);color:#fff;font-weight:800;flex:none;font-size:14px}
.sv-st:last-child .sv-ic{background:#2f8a5d}
.sv-st b{font-size:16.5px}.sv-st p{margin-top:2px;line-height:1.55;color:var(--mu);font-size:14.5px}
.sv-q{border:1px solid var(--ln);border-radius:14px;padding:14px 18px;background:#fff;margin-bottom:10px}
.sv-q summary{font-weight:700;cursor:pointer;font-size:15px}.sv-q p{margin-top:8px;line-height:1.6;color:var(--mu);font-size:14.5px}
.sv-side{flex:1 1 300px;max-width:360px;margin-top:36px;display:grid;gap:12px;position:sticky;top:92px}
.sv-side .sv-card{padding:18px}
.sv-lb{font-size:12.5px;font-weight:700;margin:10px 0 5px;display:block}
.sv-in{width:100%;min-height:42px;border:1.5px solid #dccff3;border-radius:11px;padding:0 12px;font:500 14.5px inherit;color:var(--ink);background:#fff}
.sv-in:focus{outline:2px solid var(--p);outline-offset:1px}
.sv-all{background:var(--soft)}.sv-all h4{margin:0;padding:0 10px 8px;font-size:12.5px;letter-spacing:.08em;color:#6d3fbf}
.sv-lst{max-height:280px;overflow:auto}
.sv-svc{display:flex;justify-content:space-between;padding:8px 10px;border-radius:10px;font-weight:600;font-size:14px}.sv-svc:hover,.sv-svc.on{background:#fff}.sv-svc.on{color:var(--pd)}
.sv-talk{background:#dff3e9!important;border-color:#a9d9bd!important}.sv-talk b{color:#1f6b45}.sv-talk p{margin:4px 0 10px;color:#2d4a3c;font-size:13.5px}
.sv-wa{background:#25D366;color:#073b1c;width:100%}
.sv-cta{margin-top:40px;text-align:center;padding:40px 0;background:var(--soft);border-top:1px solid var(--ln)}
.sv-cta h2{font-size:clamp(24px,3.4vw,36px);max-width:680px;margin:0 auto 10px}.sv .sv-cta p{font-size:16px;color:var(--mu);margin-bottom:16px}.sv-cta .sv-row{justify-content:center}
@media(max-width:900px){.sv-side{position:static;max-width:none}.sv-fl{display:none}.sv-hero{padding-top:92px}}
`;

function Ck() {
  return p.jsx("span", { className: "sv-ck", children: p.jsx("svg", { width: 13, height: 13, viewBox: "0 0 24 24", fill: "none", stroke: "#fff", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: p.jsx("path", { d: "M5 12l5 5 9-10" }) }) });
}
const h = (t, props, ...kids) => p.jsxs(t, { ...props, children: kids });
const Sec = (kick, title, body) => h("section", { className: "sv-sec" }, h("span", { className: "sv-kick" }, kick), h("h2", null, title), body);

function ServiceDetailPage() {
  const [loc, nav] = Ni();
  const slug = loc.split("?")[0].split("#")[0].replace(/\/+$/, "").split("/").pop();
  const s = SERVICE_DETAILS.find((x) => x.slug === slug);
  const [form, setForm] = A.useState({ n: "", p: "", m: "" });
  A.useEffect(() => { window.scrollTo({ top: 0 }); }, [slug]);
  if (!s) return p.jsx(NotFound, {});
  const go = (href) => (e) => { e.preventDefault(); nav(href); };
  const submit = (e) => {
    e.preventDefault();
    const t = `Hello Tech Twist, I need: ${s.name}.\nName: ${form.n}\nPhone: ${form.p}` + (form.m ? `\nDetails: ${form.m}` : "");
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(t)}`, "_blank", "noopener");
  };
  const img = "/images/" + encodeURI(s.img);
  const parts = s.h1.split("{a}");
  const card = (c, bg) => h("div", { className: "sv-card", style: { background: bg } }, h("span", { className: "sv-kick" }, c[0]), h("h3", null, c[1]), h("p", null, c[2]), h("div", { className: "sv-ul" }, c[3].map((x) => h("div", { key: x }, p.jsx(Ck, {}), x))));
  const url = `https://techtwistglobal.com/services/${s.slug}`;
  const ld = { "@context": "https://schema.org", "@type": "Service", name: s.name, description: s.desc, url, provider: { "@type": "LocalBusiness", name: "Tech Twist Global", telephone: PHONE, url: "https://techtwistglobal.com", address: { "@type": "PostalAddress", streetAddress: "Office #312, Eden Tower, Main Boulevard Gulberg III", addressLocality: "Lahore", addressCountry: "PK" } }, areaServed: "Worldwide" };
  return h("div", { className: "min-h-screen bg-background sv" },
    p.jsx("style", { children: CSS }),
    p.jsx(SEO, { title: `${s.name} in Lahore, Pakistan | Tech Twist Global`, description: s.desc, keywords: `${s.name}, ${s.tags.join(", ")}, Tech Twist Global, Lahore`, canonical: url, structuredData: ld }),
    p.jsx(Navbar, {}),
    h("section", { className: "sv-hero" }, h("div", { className: "sv-w" },
      h("div", { className: "sv-crumb" }, h("a", { href: "/", onClick: go("/") }, "Home"), "  /  ", h("a", { href: "/services", onClick: go("/services") }, "Services"), "  /  ", h("b", null, s.name)),
      h("div", { className: "sv-hg" },
        h("div", { className: "t" },
          h("span", { className: "sv-tg" }, h("span", { className: "sv-dot" }), s.eyebrow),
          h("h1", null, parts[0], h("em", null, s.accent), parts[1]),
          h("p", { className: "sv-lead" }, s.lead),
          h("div", { className: "sv-row" }, h("a", { className: "sv-btn sv-b1", href: "#quote" }, "Get free quote"), h("a", { className: "sv-btn sv-b2", href: `https://wa.me/${WA}`, target: "_blank", rel: "noopener noreferrer" }, "Chat on WhatsApp")),
          h("div", { className: "sv-row", style: { marginTop: 18 } }, s.tags.map((t) => h("span", { key: t, className: "sv-tg", style: { fontWeight: 500 } }, t)))),
        h("div", { className: "v" },
          h("div", { className: "sv-shot" }, p.jsx("img", { src: img, alt: s.alt, width: 900, height: 675, fetchPriority: "high", decoding: "async" })),
          h("div", { className: "sv-fl sv-f1" }, s.floats[0]), h("div", { className: "sv-fl sv-f2" }, s.floats[1]))))),
    h("div", { className: "sv-w sv-stats" }, h("div", { className: "sv-card" }, STATS.map(([n, l]) => h("div", { className: "s", key: l }, h("b", null, n), h("span", null, l))))),
    h("div", { className: "sv-w sv-body" },
      h("div", { className: "sv-main" },
        h("section", { className: "sv-sec", id: "overview" }, h("span", { className: "sv-kick" }, "OVERVIEW"), h("h2", null, s.ovt), h("p", { className: "sv-pl" }, s.ovp[0]), h("p", { className: "sv-pl" }, s.ovp[1]), h("div", { className: "sv-two" }, card(s.ca, "#f3effc"), card(s.cb, "#e3ecfb"))),
        Sec("WHAT WE HANDLE", `What our ${s.name} team covers`, h("div", { className: "sv-tiles" }, s.handles.map(([t, d], k) => h("div", { className: "sv-tile", key: t, style: { background: PAL[k % 4][0] } }, h("i", { style: { color: PAL[k % 4][1] } }, String(k + 1).padStart(2, "0")), h("b", null, t), h("span", null, d))))),
        Sec("HOW IT WORKS", "Live in four steps", h("div", { className: "sv-steps" }, s.steps.map(([t, d], k) => h("div", { className: "sv-st", key: t }, h("span", { className: "sv-ic" }, k + 1), h("div", null, h("b", null, t), h("p", null, d)))))),
        Sec("INCLUDED", "Included with every project", h("div", { className: "sv-chips" }, s.chips.map((c) => h("span", { className: "sv-chip", key: c }, c)))),
        Sec("WHY TECH TWIST", "Why businesses choose us", h("div", { className: "sv-why" }, s.why.map(([t, d]) => h("div", { className: "sv-card", key: t }, h("b", null, t), h("p", null, d))))),
        Sec("WHO IT'S FOR", "Built for growing businesses", h("div", { className: "sv-chips" }, s.who.map((c) => h("span", { className: "sv-chip", key: c }, c)))),
        Sec("FAQ", "Questions we hear often", h("div", null, s.faq.map(([q, a], k) => h("details", { className: "sv-q", key: q, open: k === 0 }, h("summary", null, q), h("p", null, a)))))),
      h("aside", { className: "sv-side", id: "quote" },
        h("div", { className: "sv-card", style: { border: "2px solid #dccff3" } }, h("b", { style: { fontSize: 18 } }, "Get a free quote"), h("p", { style: { margin: "4px 0 2px", fontSize: 13.5, color: "#4a4f86" } }, "We reply within one business day."),
          h("form", { onSubmit: submit },
            h("label", { className: "sv-lb", htmlFor: "sv-n" }, "Your name"), p.jsx("input", { className: "sv-in", id: "sv-n", required: true, autoComplete: "name", placeholder: "Full name", value: form.n, onChange: (e) => setForm({ ...form, n: e.target.value }) }),
            h("label", { className: "sv-lb", htmlFor: "sv-p" }, "Phone / WhatsApp"), p.jsx("input", { className: "sv-in", id: "sv-p", required: true, type: "tel", autoComplete: "tel", placeholder: "+92 ...", value: form.p, onChange: (e) => setForm({ ...form, p: e.target.value }) }),
            h("label", { className: "sv-lb", htmlFor: "sv-m" }, "What do you need?"), p.jsx("input", { className: "sv-in", id: "sv-m", placeholder: "Tell us a little about your requirement", value: form.m, onChange: (e) => setForm({ ...form, m: e.target.value }) }),
            h("button", { className: "sv-btn sv-b1", style: { width: "100%", marginTop: 14 }, type: "submit" }, "Send request on WhatsApp"))),
        h("div", { className: "sv-card sv-all" }, h("h4", null, "ALL SERVICES"), h("div", { className: "sv-lst" }, SERVICE_DETAILS.map((x) => h("a", { key: x.slug, className: "sv-svc" + (x.slug === s.slug ? " on" : ""), href: `/services/${x.slug}`, onClick: go(`/services/${x.slug}`) }, x.name, h("span", null, x.slug === s.slug ? "●" : "→"))))),
        h("div", { className: "sv-card sv-talk" }, h("b", null, "Prefer to talk?"), h("p", null, PHONE, p.jsx("br", {}), EMAIL), h("a", { className: "sv-btn sv-wa", href: `https://wa.me/${WA}`, target: "_blank", rel: "noopener noreferrer" }, "Chat on WhatsApp")))),
    h("section", { className: "sv-cta" }, h("div", { className: "sv-w" }, h("h2", null, `Ready to get started with ${s.name}?`), h("p", null, "Tell us what you need and get a free quote."), h("div", { className: "sv-row" }, h("a", { className: "sv-btn sv-b1", href: "#quote" }, "Get free quote"), h("a", { className: "sv-btn sv-b2", href: "/services", onClick: go("/services") }, "Explore all services →")))),
    p.jsx(Footer, {}));
}
export { ServiceDetailPage };
