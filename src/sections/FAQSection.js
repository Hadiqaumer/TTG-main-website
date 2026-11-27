// sections/FAQSection.js
import { _e, p } from "../lib/vendor.js";

// ---- Tech Twist pastel palette (same as the service cards) --------------------
const NAVY = "#161C5B";
const INK = "#454B7A";
const TONES = [
  { bg: "#D5EEDF", bd: "#A9D9BD", fg: "#2F8A5D" },
  { bg: "#E6DDF8", bd: "#C9B8EE", fg: "#6D3FBF" },
  { bg: "#FFE3D6", bd: "#F5BFA6", fg: "#B9582F" },
  { bg: "#DCE8FA", bd: "#B6CDF0", fg: "#2F63B8" }
];

const CATEGORIES = [
  {
    title: "General",
    items: [
      { q: "What services does TechTwist Global provide?", a: "TechTwist Global provides business process outsourcing (BPO), inbound and outbound call center services, 24/7 customer support, offshore staffing, custom POS software development, Cloud PBX integration, VoIP solutions, and barcode and biometric system integration." },
      { q: "How can I get started with TechTwist Global?", a: "You can get started by contacting TechTwist Global through its website and sharing your business requirements. The team can discuss suitable BPO, customer support, custom POS development, or business integration solutions based on your needs." }
    ]
  },
  {
    title: "Call Center & BPO",
    items: [
      { q: "What are BPO call center services?", a: "BPO call center services involve outsourcing customer communication and business operations to a specialized external team. These services include inbound customer support, outbound sales calls, lead generation, telemarketing, technical assistance, and customer service management." },
      { q: "Does TechTwist Global offer 24/7 customer support services?", a: "Yes, TechTwist Global offers 24/7 BPO customer support solutions to help businesses manage customer inquiries, service requests, technical issues, and other communication needs across different time zones." },
      { q: "What is the difference between inbound and outbound call center services?", a: "Inbound call center services handle incoming customer calls, including inquiries, complaints, technical support, and order assistance. Outbound call center services involve contacting customers or prospects for sales, lead generation, telemarketing, follow-ups, and appointment scheduling." },
      { q: "Why should businesses outsource customer support to a BPO company?", a: "Outsourcing customer support helps businesses reduce operational expenses, access trained support representatives, extend service availability, improve customer response times, and scale their support operations without managing an in-house call center." },
      { q: "Does TechTwist Global provide offshore call center outsourcing?", a: "TechTwist Global provides offshore BPO and call center outsourcing solutions, helping businesses access dedicated customer support and outbound calling teams while managing operational costs and customer communication requirements." },
      { q: "Can businesses hire dedicated offshore BPO support teams?", a: "Yes, businesses can work with dedicated offshore BPO teams for inbound customer service, outbound sales, technical support, lead generation, and other customer communication activities. Team size and responsibilities can be aligned with operational requirements." },
      { q: "How much does BPO call center outsourcing cost?", a: "BPO call center outsourcing costs depend on the number of agents, working hours, service type, communication channels, technology requirements, and contract duration. Businesses should request a customized quotation based on their specific requirements." }
    ]
  },
  {
    title: "Custom POS Systems",
    items: [
      { q: "What is custom POS software development?", a: "Custom POS software development involves creating point-of-sale systems tailored to a business's specific operations. These systems can include billing, inventory tracking, sales reporting, barcode scanning, payment processing, employee management, and multi-location functionality." },
      { q: "Which industries can benefit from custom POS software?", a: "Custom POS software can support restaurants, grocery stores, retail shops, pharmacies, supermarkets, hospitality businesses, and other organizations that need efficient billing, inventory management, and sales tracking." },
      { q: "Can custom POS software integrate with barcode and biometric systems?", a: "Yes, custom POS solutions can be integrated with barcode scanners, biometric attendance devices, employee identification systems, and compatible business hardware to improve inventory control, employee management, and operational efficiency." }
    ]
  },
  {
    title: "Cloud PBX & VoIP",
    items: [
      { q: "What is Cloud PBX, and how does it benefit businesses?", a: "Cloud PBX is a cloud-hosted business phone system that manages calls over an internet connection. It enables businesses to handle calls remotely, connect multiple offices, manage extensions, and support flexible communication without relying entirely on traditional telephone infrastructure." },
      { q: "Can Cloud PBX integrate with modern POS systems?", a: "Cloud PBX can integrate with compatible POS platforms through APIs and other supported integration methods. Depending on the system, businesses can connect customer communication, call records, and sales workflows to improve operational coordination." },
      { q: "What is the difference between Cloud PBX and traditional PABX?", a: "Traditional PABX generally relies on physical hardware installed at a business location, whereas Cloud PBX operates through hosted infrastructure and internet connectivity. Cloud PBX can offer greater flexibility, remote accessibility, and easier expansion, depending on the provider and configuration." },
      { q: "Does TechTwist Global provide VoIP and IP telephony integration?", a: "TechTwist Global offers business communication and telephony integration solutions, including VoIP and IP telephony installation and configuration, depending on business requirements and infrastructure compatibility." }
    ]
  }
];

// Which categories go in which column (indexes into CATEGORIES)
const COLUMNS = [[1], [0, 2, 3]];

// Structured data so search engines can read the Q&A
const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: CATEGORIES.flatMap((c) => c.items).map((i) => ({
    "@type": "Question",
    name: i.q,
    acceptedAnswer: { "@type": "Answer", text: i.a }
  }))
};

const FAQ_CSS = `
.tt-faq-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;align-items:stretch}
.tt-faq-list{display:flex;flex-direction:column;gap:8px}
@media (min-width:768px){
.tt-faq-col>.tt-faq-cat:last-child{flex:1 1 auto;display:flex;flex-direction:column}
.tt-faq-col>.tt-faq-cat:last-child>.tt-faq-list{flex:1 1 auto;justify-content:space-between}
}
@media (min-width:768px){.tt-faq-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}}
.tt-faq-col{display:flex;flex-direction:column;gap:20px;min-width:0}
.tt-faq{border-radius:16px;background:rgba(255,255,255,.78);border:1px solid rgba(255,255,255,.95);box-shadow:0 8px 24px -16px rgba(22,28,91,.25);transition:background .2s ease,box-shadow .2s ease,transform .2s ease}
.tt-faq:hover{transform:translateY(-1px);box-shadow:0 14px 30px -16px rgba(139,92,208,.4)}
.tt-faq[open]{background:#fff;box-shadow:0 16px 34px -18px rgba(139,92,208,.45)}
.tt-faq summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:16px}
.tt-faq summary::-webkit-details-marker{display:none}
.tt-faq summary:focus-visible{outline:3px solid #8B5CD0;outline-offset:2px}
.tt-chev{flex:none;width:28px;height:28px;border-radius:999px;display:flex;align-items:center;justify-content:center;background:var(--tt-bg);border:1.5px solid var(--tt-bd);color:var(--tt-fg);transition:transform .25s ease}
.tt-faq[open] .tt-chev{transform:rotate(45deg)}
.tt-faq-a{padding:0 14px 14px;animation:tt-faq-in .3s ease}
.tt-faq-a p{margin:0;padding-top:10px;border-top:1px solid rgba(22,28,91,.08);font-size:14px;line-height:1.65;color:${INK}}
@keyframes tt-faq-in{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion: reduce){.tt-faq,.tt-chev{transition:none}.tt-faq-a{animation:none}}
`;

function FaqItem({ q, a, tone, open }) {
  return p.jsxs("details", { className: "tt-faq", name: "tt-faq", open: open || undefined, style: { "--tt-bg": tone.bg, "--tt-bd": tone.bd, "--tt-fg": tone.fg }, children: [
    p.jsxs("summary", { children: [
      p.jsx("span", { style: { flex: 1, fontSize: 15, fontWeight: 700, lineHeight: 1.4, color: NAVY }, children: q }),
      p.jsx("span", { className: "tt-chev", "aria-hidden": "true", children: p.jsxs("svg", { viewBox: "0 0 24 24", width: 14, height: 14, fill: "none", stroke: "currentColor", strokeWidth: 2.6, strokeLinecap: "round", children: [p.jsx("line", { x1: 12, y1: 5, x2: 12, y2: 19 }), p.jsx("line", { x1: 5, y1: 12, x2: 19, y2: 12 })] }) })
    ] }),
    p.jsx("div", { className: "tt-faq-a", children: p.jsx("p", { children: a }) })
  ] });
}

function renderCategory(ci) {
  const c = CATEGORIES[ci];
  const tone = TONES[ci % TONES.length];
  return p.jsxs(_e.div, { className: "tt-faq-cat", initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-40px" }, transition: { duration: 0.45 }, children: [
    p.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }, children: [
      p.jsx("span", { "aria-hidden": "true", style: { width: 12, height: 12, borderRadius: 999, background: tone.fg, boxShadow: `0 0 0 4px ${tone.bg}`, flex: "none" } }),
      p.jsx("h4", { style: { margin: 0, fontSize: 18, fontWeight: 800, letterSpacing: "-0.01em", color: NAVY }, children: c.title }),
      p.jsx("span", { style: { fontSize: 12, fontWeight: 700, color: tone.fg, background: tone.bg, borderRadius: 999, padding: "3px 10px", whiteSpace: "nowrap" }, children: `${c.items.length} ${c.items.length === 1 ? "question" : "questions"}` }),
      p.jsx("div", { style: { height: 1, flex: 1, background: "rgba(22,28,91,.10)" } })
    ] }),
    p.jsx("div", { className: "tt-faq-list", children: c.items.map((it, ii) => p.jsx(FaqItem, { q: it.q, a: it.a, tone, open: false }, it.q)) })
  ] }, c.title);
}

function FAQSection() {
  return p.jsxs("section", { id: "faq", className: "relative overflow-hidden", style: { paddingTop: "2rem", paddingBottom: "2rem", background: "linear-gradient(to bottom, #f1f5f9 0%, #f8fafc 100%)" }, children: [
    p.jsx("style", { children: FAQ_CSS }),
    p.jsx("script", { type: "application/ld+json", dangerouslySetInnerHTML: { __html: JSON.stringify(FAQ_SCHEMA) } }),
    // p.jsx("div", { className: "absolute inset-0 opacity-40", style: { backgroundImage: "linear-gradient(rgba(148,163,184,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.15) 1px, transparent 1px)", backgroundSize: "40px 40px" } }),
    p.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10", children: [
      p.jsx("div", { className: "text-center max-w-3xl mx-auto", style: { marginBottom: "1.5rem" }, children: p.jsxs(_e.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, className: "space-y-2", children: [
        p.jsxs("div", { className: "inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs", children: [p.jsx("div", { className: "w-8 h-0.5 bg-primary rounded" }), "FAQs", p.jsx("div", { className: "w-8 h-0.5 bg-primary rounded" })] }),
        p.jsxs("h3", { className: "text-3xl sm:text-4xl md:text-5xl font-black text-foreground leading-[1.1]", children: ["Frequently Asked ", p.jsx("span", { className: "text-gradient-warm", children: "Questions" })] }),
        p.jsx("p", { className: "text-muted-foreground text-base sm:text-lg leading-relaxed", children: "Quick answers about our BPO, call center, custom POS and telephony services." })
      ] }) }),
      p.jsx("div", { className: "tt-faq-grid", children: COLUMNS.map((col, i) => p.jsx("div", { className: "tt-faq-col", children: col.map(renderCategory) }, i)) })
    ] })
  ] });
}
export {
  FAQSection
};