// sections/Testimonials.js
import { _e, p, tl } from "../lib/vendor.js";

const GV = [
  {
    name: "Sarah Jenkins",
    role: "Operations Director",
    company: "RetailFast",
    text: "Tech Twist transformed our customer support. Their inbound team reduced our wait times by 60%, and the integration with our systems was flawless.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
  },
  {
    name: "David Chen",
    role: "Owner",
    company: "Spice Route Restaurant",
    text: "The custom POS solution they built for us completely revolutionized how we handle orders. Incredibly intuitive and reliable hardware.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop",
  },
  {
    name: "Marcus Thorne",
    role: "CEO",
    company: "LogicLogistics",
    text: "Relying on Tech Twist for our dispatch services was the best decision we made this year. Professional, accurate, and always available.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop",
  },
];

const O1 = [
  { name: "Du Telecom", image: "du.png" },
  { name: "EDI", image: "edi.png" },
  { name: "Career House", image: "career.png" },
  { name: "E Corp", image: "idea.png" },
  { name: "MWH", image: "mh.png" },
  { name: "UAE Partners", image: "uae.png" },
  { name: "Cloud Solutions", image: "cloud.png" },
  { name: "D Services", image: "task.png" },
  { name: "OutSource Pro", image: "out.jfif" },
];

function Testimonials() {
  return p.jsxs("section", {
    id: "testimonials",
    className: "relative overflow-hidden tt-light",
    style: {
      paddingTop: "2rem",
      paddingBottom: "2rem",
      background: "linear-gradient(135deg, #dff3e9 0%, #e8e0f7 55%, #fdebe3 100%)",
    },
    children: [
      p.jsx("div", {
        className: "absolute inset-0 opacity-8",
        style: {
          backgroundImage: "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)",
          backgroundSize: "48px 48px",
        },
      }),
      p.jsx("div", {
        className: "absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-slate-950 to-transparent",
      }),
      p.jsxs("div", {
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
        children: [
          // Section Header
          p.jsxs("div", {
            className: "text-center space-y-2",
            style: { marginBottom: "1.5rem" },
            children: [
              p.jsxs("div", {
                className: "inline-flex items-center gap-2 text-indigo-400 font-bold uppercase tracking-widest text-xs",
                children: [
                  p.jsx("div", { className: "w-8 h-0.5 bg-indigo-400 rounded" }),
                  "Client Success Stories",
                  p.jsx("div", { className: "w-8 h-0.5 bg-indigo-400 rounded" }),
                ],
              }),
              p.jsx("h3", {
                className: "text-3xl sm:text-4xl md:text-5xl font-black text-white leading-[1.1]",
                children: "Trusted by Leaders",
              }),
              p.jsx("p", {
                className: "text-slate-400 text-base sm:text-lg max-w-2xl mx-auto",
                children: "Don't take our word for it here's what our partners say about working with Tech Twist.",
              }),
            ],
          }),

          // Testimonials Cards Grid
          p.jsx("div", {
            className: "grid md:grid-cols-3 gap-4",
            children: GV.map((e, t) =>
              p.jsx(
                _e.div,
                {
                  initial: { opacity: 0, y: 30 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { delay: t * 0.15, duration: 0.5 },
                  children: p.jsxs("div", {
                    className:
                      "relative h-full bg-white/5 hover:bg-white/8 border border-white/10 hover:border-white/20 rounded-3xl transition-all duration-300 hover:-translate-y-1 flex flex-col",
                    style: { padding: "1.25rem" },
                    children: [
                      p.jsx("div", {
                        className: "flex gap-1",
                        style: { marginBottom: "0.75rem" },
                        children: [...Array(e.rating)].map((s, i) =>
                          p.jsx(
                            tl,
                            {
                              size: 16,
                              className: "fill-yellow-400 text-yellow-400",
                            },
                            i
                          )
                        ),
                      }),
                      p.jsx("p", {
                        className: "text-slate-300 leading-relaxed text-base flex-1",
                        style: { marginBottom: "1rem" },
                        children: e.text,
                      }),
                      p.jsxs("div", {
                        className: "flex items-center gap-3 mt-auto",
                        children: [
                          p.jsx("div", {
                            className:
                              "w-12 h-12 rounded-full overflow-hidden border-2 border-indigo-500/40 flex-shrink-0",
                            children: p.jsx("img", {
                              src: e.image,
                              alt: e.name,
                              className: "w-full h-full object-cover",
                              loading: "lazy",
                            }),
                          }),
                          p.jsxs("div", {
                            children: [
                              p.jsx("p", {
                                className: "font-bold text-white text-sm",
                                children: e.name,
                              }),
                              p.jsxs("p", {
                                className: "text-indigo-400 text-xs font-medium",
                                children: [e.role, " · ", e.company],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                },
                t
              )
            ),
          }),

          // Trusted Partners & Logos Section (disabled)
          // Uses O1 above: two rows of logo tiles (first 6, then the rest).
        ],
      }),
    ],
  });
}

export { Testimonials };