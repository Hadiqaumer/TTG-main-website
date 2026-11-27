
import { _e, aS, el, iS, kj, mM, nm, p, pr, uS, yr, zM } from "../lib/vendor.js";

const VV = [
  { icon: aS, value: "4+", label: "Years of Experience" },
  { icon: yr, value: "5,000+", label: "Customers Served" },
  { icon: nm, value: "1M+", label: "Calls Managed" },
  { icon: uS, value: "99.2%", label: "Customer Satisfaction" },
  { icon: zM, value: "100+", label: "Team Size" },
  { icon: el, value: "3+", label: "Countries Served" },
  { icon: kj, value: "20+", label: "Ongoing Projects" }
];

const LV = [
  {
    icon: mM,
    title: "Pakistan Software Export Board Approved",
    short: "PSEB",
    desc: "Officially registered and approved by PSEB, Pakistan's premier authority for IT and software export companies.",
    status: "Approved",
    logo: "/images/PSEB-logo.png",
    pdf: "/certificates/pseb.pdf"
  },
  {
    icon: iS,
    title: "Approved by Securities and Exchange Commission of Pakistan",
    short: "SECP",
    desc: "Fully incorporated and compliant with SECP regulations, ensuring transparent corporate governance and legal standing.",
    status: "Approved",
    logo: "/images/R.webp",
     pdf: "/certificates/secp.pdf"
  },
  {
    icon: mM,
    title: "Federal Board of Revenue - Government of Pakistan",
    short: "FBR",
    desc: "Registered with the Federal Board of Revenue, Government of Pakistan.",
    status: "Approved",
    logo: "/images/fbr-logo-1.webp",
    pdf: "/certificates/fbr.pdf"
  },
  {
    icon: iS,
    title: "Markaz Industry Facilation Center - Government Of Pakistan",
    short: "MIFC by PSEB",
    desc: "Certificate by Pakistan Software Export Board (PSEB), Ministry of Information Technology & Telecommunication, Government of Pakistan.",
    status: "Approved",
    logo: "/images/tech-destination-pakistan-pseb-logo-png_seeklogo-610934.png",
    pdf: "/certificates/markaz.pdf"
  }
];

function Achievements() {
  return p.jsxs("section", {
    className: "py-6 sm:py-10 relative overflow-hidden bg-white",
    children: [
      // Background grid
      // p.jsx("div", {
      //   className: "absolute inset-0 opacity-40 pointer-events-none",
      //   style: {
      //     backgroundImage:
      //       "linear-gradient(rgba(148,163,184,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.15) 1px, transparent 1px)",
      //     backgroundSize: "40px 40px"
      //   }
      // }),

      p.jsxs("div", {
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
        children: [
          // Achievements heading
          p.jsxs(_e.div, {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            className: "text-center mb-10 sm:mb-12",
            children: [
              p.jsx("p", {
                className:
                  "text-primary font-bold uppercase tracking-widest text-xs mb-3",
                children: "Proven Track Record"
              }),
              p.jsx("h2", {
                className:
                  "text-3xl sm:text-4xl md:text-5xl font-black text-foreground",
                children: "Company Achievements"
              })
            ]
          }),

          // Achievement statistics
          p.jsx(_e.div, {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.6 },
            className:
              "flex flex-wrap justify-center gap-3 sm:gap-4 mb-16 sm:mb-20",
            children: VV.map((e, t) =>
              p.jsxs(
                _e.div,
                {
                  initial: { opacity: 0, scale: 0.9 },
                  whileInView: { opacity: 1, scale: 1 },
                  viewport: { once: true },
                  transition: { delay: t * 0.07, duration: 0.4 },
                  className:
                    "flex flex-col items-center gap-2 bg-white border border-border/60 rounded-2xl px-5 sm:px-7 py-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 min-w-[120px]",
                  children: [
                    p.jsx("div", {
                      className:
                        "w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary",
                      children: p.jsx(e.icon, { size: 20 })
                    }),
                    p.jsx("div", {
                      className: "text-2xl font-black text-foreground",
                      children: e.value
                    }),
                    p.jsx("div", {
                      className:
                        "text-xs text-muted-foreground font-medium text-center leading-tight",
                      children: e.label
                    })
                  ]
                },
                t
              )
            )
          }),

          // Divider
          p.jsx("div", {
            className:
              "w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mb-16 sm:mb-20"
          }),

          // Certifications section
          p.jsxs("div", {
            className:
              "relative overflow-hidden rounded-3xl sm:rounded-[36px] bg-gradient-to-br from-[#0b3b75] via-[#155eaa] to-[#087dbb] px-4 py-12 sm:px-8 sm:py-16 lg:px-12",
            children: [
              // Decorative background circles
              p.jsx("div", {
                className:
                  "absolute -top-24 -right-20 w-80 h-80 rounded-full border border-white/10 pointer-events-none"
              }),
              p.jsx("div", {
                className:
                  "absolute -bottom-32 -left-20 w-96 h-96 rounded-full border border-white/10 pointer-events-none"
              }),
              p.jsx("div", {
                className:
                  "absolute top-1/2 right-1/4 w-64 h-64 rounded-full bg-white/5 blur-3xl pointer-events-none"
              }),

              p.jsxs("div", {
                className: "relative z-10",
                children: [
                  // Certification heading
                  p.jsxs(_e.div, {
                    initial: { opacity: 0, y: 20 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true },
                    className:
                      "text-center max-w-2xl mx-auto mb-10 sm:mb-12",
                    children: [
                      p.jsx("p", {
                        className:
                          "text-blue-100 font-bold uppercase tracking-widest text-xs mb-3",
                        children: "Trust & Compliance"
                      }),
                      p.jsx("h2", {
                        className:
                          "text-3xl sm:text-4xl md:text-5xl font-black text-foreground",
                        children: "Certifications & Standards"
                      }),
                      p.jsx("p", {
                        className:
                          "text-blue-100/90 text-sm sm:text-base leading-relaxed",
                        children:
                          "Our registrations and memberships reflect our commitment to professional standards, transparency and business compliance."
                      })
                    ]
                  }),

                  // Certification cards
                  p.jsx("div", {
                    className:
                      "grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 max-w-5xl mx-auto",
                    children: LV.map((e, t) =>
                      p.jsxs(
                        _e.div,
                        {
                          initial: { opacity: 0, y: 20 },
                          whileInView: { opacity: 1, y: 0 },
                          viewport: { once: true },
                          transition: { delay: t * 0.12, duration: 0.5 },
                          className:
                            "group flex flex-col bg-white rounded-2xl p-5 sm:p-6 border border-white/70 shadow-lg shadow-blue-950/10 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300",
                          children: [
                            // Logo image and approval badge
                            p.jsxs("div", {
                              className:
                                "flex items-start justify-between gap-3 mb-5",
                              children: [
                                p.jsx("div", {
                                  className:
                                    "w-14 h-14 sm:w-14 sm:h-14 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-3 overflow-hidden",
                                  children: p.jsx("img", {
                                    src: e.logo,
                                    alt: e.short + " certification logo",
                                    loading: "lazy",
                                    decoding: "async",
                                    className:
                                      "max-w-full max-h-full object-contain"
                                  })
                                }),

                                p.jsxs("span", {
                                  className:
                                    "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold bg-green-50 text-green-700 border border-green-200 whitespace-nowrap",
                                  children: [
                                    p.jsx(pr, { size: 11 }),
                                    e.status
                                  ]
                                })
                              ]
                            }),

                            // Certificate short name
                            p.jsx("p", {
                              className:
                                "text-[11px] text-primary font-extrabold uppercase tracking-widest mb-2",
                              children: e.short
                            }),

                            // Certificate title
                            p.jsx("h3", {
                              className:
                                "text-base sm:text-lg font-bold text-slate-900 leading-snug mb-3",
                              children: e.title
                            }),

                            // Certificate description
                            p.jsx("p", {
                              className:
                                "text-xs sm:text-sm text-slate-500 leading-relaxed mb-6 flex-1",
                              children: e.desc
                            }),

                            
p.jsxs("a", {
  href: e.pdf,
  target: "_blank",
  rel: "noopener noreferrer",
  className: "flex items-center justify-center gap-2 px-8 rounded-xl font-bold text-sm sm:text-base text-white transition-all duration-300",
style: { height: "3.25rem", background: "#8f67cc", border: "1px solid #8f67cc" },
  children: [
    p.jsx("span", {
      children: "Preview Certificate"
    }),
    p.jsx("span", {
      className: "text-base leading-none",
      children: "↗"
    })
  ]
})

                          ]
                        },
                        t
                      )
                    )
                  })
                ]
              })
            ]
          })
        ]
      })
                            
    ]
  });
}

export { Achievements };
