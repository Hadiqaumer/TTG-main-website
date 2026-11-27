// sections/About.js
import { Cj, Uj, _e, el, hS, iS, p, vi, yr } from "../lib/vendor.js";

const SV = [
  {
    icon: yr,
    title: "Professional Team",
    stat: "100+",
    color: "from-blue-500 to-cyan-400",
    description: "Highly trained experts dedicated to delivering excellence in every interaction.",
  },
  {
    icon: iS,
    title: "Modern Facilities",
    stat: "3",
    color: "from-blue-500 to-cyan-400",
    description: "State-of-the-art facilities ensuring 24/7 uninterrupted service delivery globally.",
  },
  {
    icon: vi,
    title: "Customer Satisfaction",
    stat: "99.2%",
    color: "from-blue-500 to-cyan-400",
    description: "A proven track record of boosting ROI and operational efficiency for partners.",
  },
];

const TV = [
  "Customized IT Solutions",
  "Global 24/7 Support Coverage",
  "Data-Driven Strategies",
];

function About() {
  return p.jsxs("section", {
    id: "about",
    className: "py-10 bg-white relative overflow-hidden",
    children: [
      p.jsx("div", {
        className: "absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent",
      }),
      p.jsx("div", {
        className: "absolute inset-0 opacity-30",
        style: {
          backgroundImage: "radial-gradient(circle at 80% 20%, rgba(139,95,207,0.06) 0%, transparent 50%)",
        },
      }),
      p.jsxs("div", {
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
        children: [
          p.jsxs("div", {
            className: "grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch",
            style: { columnGap: "clamp(2rem, 6vw, 4.5rem)", paddingTop: "1.5rem", paddingBottom: "2.5rem" },
            children: [
              // Left Image Column (original design restored; on desktop the image now stretches to the column height)
              p.jsx(_e.div, {
                initial: { opacity: 0, x: -30 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true, margin: "-100px" },
                transition: { duration: 0.7 },
                className: "relative order-2 lg:order-1",
                style: { display: "flex" },
                children: p.jsxs("div", {
                  className: "relative",
                  style: { flex: "1 1 auto", display: "flex" },
                  children: [
                    p.jsxs("div", {
                      className: "relative w-full rounded-2xl lg:rounded-3xl overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.15)]",
                      style: { flex: "1 1 auto", minHeight: "clamp(320px, 45vw, 440px)" },
                      children: [
                        p.jsx("img", {
                          src: "images/BPO Call Center.webp",
                          alt: "Tech Twist Call Center Office",
                          className: "absolute inset-0 w-full h-full object-cover",
                          loading: "lazy",
                        }),
                        p.jsx("div", { className: "absolute inset-0 tt-ovl" }),
                        p.jsx("div", {
                          className: "absolute bottom-6 left-6 right-6",
                          children: p.jsxs("div", {
                            className: "bg-white/10 backdrop-blur-xl border border-white/20 p-5 rounded-2xl tt-light",
                            children: [
                              p.jsx("p", {
                                className: "font-display text-xl font-bold text-white mb-1",
                                children: "Innovating Since 2022",
                              }),
                              p.jsx("p", {
                                className: "text-white/70 text-sm",
                                children: "Building the future of outsourced operations",
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                    p.jsx("div", {
                      className: "absolute -top-6 -left-6 hidden md:block bg-white shadow-elegant border border-border/50 p-5 rounded-2xl animate-float z-20",
                      children: p.jsxs("div", {
                        className: "flex items-center gap-4",
                        children: [
                          p.jsx("div", {
                            className: "w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-indigo-500 flex items-center justify-center text-white shadow-lg",
                            children: p.jsx(Cj, { size: 22 }),
                          }),
                          p.jsxs("div", {
                            children: [
                              p.jsx("div", {
                                className: "text-2xl font-black text-foreground",
                                children: "4+",
                              }),
                              p.jsx("div", {
                                className: "text-xs font-bold text-muted-foreground uppercase tracking-wide",
                                children: "Years Excellence",
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    p.jsx("div", {
                      className: "absolute -bottom-8 -right-8 hidden md:block w-56 h-56 rounded-2xl overflow-hidden shadow-2xl border-4 border-white z-20 animate-float",
                      style: { animationDelay: "1.5s" },
                      children: p.jsx("img", {
                        src: "images/POS System.webp",
                        alt: "Team Collaboration",
                        className: "w-full h-full object-cover",
                         style: { objectPosition: "top center" },
                        loading: "lazy",
                      }),
                    }),
                  ],
                }),
              }),

              // Right Text/Content Column
              p.jsxs(_e.div, {
                initial: { opacity: 0, x: 30 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true, margin: "-100px" },
                transition: { duration: 0.7 },
                className: "space-y-5 order-1 lg:order-2",
                children: [
                  p.jsxs("div", {
                    className: "space-y-3",
                    children: [
                      p.jsxs("div", {
                        className: "inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs",
                        children: [
                          p.jsx("div", { className: "w-8 h-0.5 bg-primary rounded-full" }),
                          "About Tech Twist",
                        ],
                      }),
                      p.jsxs("h3", {
                        className: "text-4xl sm:text-5xl md:text-5xl lg:text-5xl font-black text-foreground leading-[1.1]",
                        children: [
                          "Your Trusted Partner",
                          " ",
                          p.jsx("span", {
                            className: "text-gradient-warm",
                            children: "for BPO and Technology Solutions",
                          }),
                        ],
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    className: "space-y-3 text-base text-muted-foreground leading-relaxed",
                    children: [
                      p.jsx("p", {
                        children: "TechTwist Global is a Lahore-based BPO and IT solutions company helping businesses manage customer interactions, optimize daily operations and adopt smarter technologies. We provide professional call center outsourcing, inbound and outbound customer support, offshore BPO services, custom point-of-sale (POS) software and business technology integration",
                      }),
                      p.jsx("p", {
                        children: "Our team works with businesses in Lahore and across Pakistan, while also serving clients in the United Kingdom, United States, United Arab Emirates and international markets. By combining skilled professionals, reliable processes and technology-driven solutions, we help businesses improve efficiency, deliver better customer experiences and focus on sustainable growth.",
                      }),
                    ],
                  }),
                  p.jsx("ul", {
                    className: "space-y-2",
                    children: TV.map((e, t) =>
                      p.jsxs(
                        "li",
                        {
                          className: "flex items-center gap-3",
                          children: [
                            p.jsx("div", {
                              className: "w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0",
                              children: p.jsx(Uj, { size: 14 }),
                            }),
                            p.jsx("span", {
                              className: "font-semibold text-foreground",
                              children: e,
                            }),
                          ],
                        },
                        t
                      )
                    ),
                  }),
                  p.jsx("div", {
                    className: "flex flex-wrap gap-3",
                    children: [
                      { icon: hS, label: "ISO Certified Quality" },
                      { icon: el, label: "Serving 3+ Countries" },
                    ].map((e, t) =>
                      p.jsxs(
                        "div",
                        {
                          className: "flex items-center gap-2 px-4 py-2 bg-secondary rounded-xl text-sm font-semibold text-foreground",
                          children: [
                            p.jsx(e.icon, { size: 14, className: "text-primary" }),
                            e.label,
                          ],
                        },
                        t
                      )
                    ),
                  }),
                ],
              }),
            ],
          }),

          // Bottom Stats Grid (disabled)
          // p.jsx("div", {
          //   className: "grid md:grid-cols-3 gap-6 mt-10",
          //   children: SV.map((e, t) => ... ),
          // }),
        ],
      }),
    ],
  });
}

export { About };