// src/sections/WhyUs.js
import { EM, _e, el, ms, p, pr, tl, vi } from "../lib/vendor.js";


const DV = [
  {
    icon: EM,
    title: "Uncompromised Quality",
    desc: "Rigorous QA processes ensure every customer interaction and tech deployment meets elite standards.",
    color: "from-blue-500 to-cyan-400",
  },
  {
    icon: el,
    title: "Global Talent Pool",
    desc: "Access to highly skilled professionals across diverse domains tailored to your requirements.",
    color: "from-blue-500 to-cyan-400",
  },
  {
    icon: ms,
    title: "Rapid Deployment",
    desc: "Agile onboarding and swift implementation of software solutions to get you running faster.",
    color: "from-blue-500 to-cyan-400",
  },
  {
    icon: pr,
    title: "Cost Efficiency",
    desc: "Optimize your operational expenses without sacrificing the quality of your output.",
    color: "from-blue-500 to-cyan-400",
  },
  {
    icon: vi,
    title: "24/7 Dedicated Support",
    desc: "Our support team stays available around the clock to keep your business operations running smoothly.",
    color: "from-blue-500 to-cyan-400",
  },
  {
    icon: tl,
    title: "Seamless Integration",
    desc: "Connect your existing tools, systems and workflows with reliable technology integration.",
    color: "from-blue-500 to-cyan-400",
  },
];


const k1 = [
  { value: "98%", label: "Client Retention Rate", icon: tl },
  { value: "1M+", label: "Interactions Handled", icon: vi },
  { value: "5000+", label: "Customers Served", icon: el },
  { value: "24/7", label: "Dedicated Support", icon: ms },
];

function WhyUs() {
  return p.jsxs("section", {
    id: "why-us",
    className: "bg-white relative overflow-hidden",
    style: { paddingTop: "2rem", paddingBottom: "2rem" },
    children: [
      // Background decoration
      p.jsx("div", {
        className: "absolute inset-0 opacity-30",
        style: {
          backgroundImage:
            "radial-gradient(circle at 20% 80%, rgba(139,95,207,0.06) 0%, transparent 50%)",
        },
      }),

      // Custom responsive CSS and animations
      p.jsx("style", {
        children: `
          .whyus-stats-layout {
            display: grid;
            grid-template-columns: 1fr;
            gap: 16px;
          }

          /* Four stats columns on desktop */
          .whyus-stats-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 12px;
          }

          /* Two columns below 787px, including mobile */
          @media (max-width: 786px) {
            .whyus-stats-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 10px;
            }
          }

          /* Heading and stats side by side */
          @media (min-width: 787px) {
            .whyus-stats-layout {
              grid-template-columns: minmax(0, 1fr) minmax(0, 3fr);
              align-items: stretch;
              gap: 20px;
            }

            .whyus-stats-heading {
              grid-column: 1;
            }

            .whyus-stats-content {
              grid-column: 2;
              border-left: 1px solid rgba(15, 23, 42, 0.1);
              padding-left: 24px;
            }
          }

          /* Gentle continuous wobble animation */
          @keyframes whyus-wobble {
            0%, 100% {
              transform: rotate(0deg) translateY(0);
            }
            15% {
              transform: rotate(-3deg) translateY(-2px);
            }
            30% {
              transform: rotate(3deg) translateY(0);
            }
            45% {
              transform: rotate(-2deg) translateY(-1px);
            }
            60% {
              transform: rotate(2deg) translateY(0);
            }
            75% {
              transform: rotate(-1deg);
            }
            90% {
              transform: rotate(1deg);
            }
          }

          .whyus-wobble {
            animation: whyus-wobble 3s ease-in-out infinite;
            transform-origin: center;
            will-change: transform;
          }

          .whyus-wobble:hover {
            animation-play-state: paused;
          }

          @media (prefers-reduced-motion: reduce) {
            .whyus-wobble {
              animation: none;
            }
          }
        `,
      }),

      // Main content
      p.jsxs("div", {
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
        children: [
          // Section Header
          p.jsx("div", {
            className: "text-center max-w-3xl mx-auto",
            style: { marginBottom: "1.5rem" },
            children: p.jsxs(_e.div, {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "space-y-2",
              children: [
                p.jsxs("div", {
                  className:
                    "inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs",
                  children: [
                    p.jsx("div", {
                      className: "w-8 h-0.5 bg-primary rounded",
                    }),
                    "The Tech Twist Advantage",
                    p.jsx("div", {
                      className: "w-8 h-0.5 bg-primary rounded",
                    }),
                  ],
                }),

                p.jsxs("h3", {
                  className:
                    "text-3xl sm:text-4xl md:text-5xl font-black text-foreground leading-[1.1]",
                  children: [
                    "Why Partner ",
                    p.jsx("span", {
                      className: "text-gradient-warm",
                      children: "With Us?",
                    }),
                  ],
                }),

                p.jsx("p", {
                  className:
                    "text-muted-foreground text-base sm:text-lg leading-relaxed",
                  children:
                    "We go beyond standard service delivery aligning our goals with yours, providing a dedicated infrastructure that feels like an in-house extension of your team.",
                }),
              ],
            }),
          }),

          // TOP SECTION: Features and Image
          p.jsxs("div", {
            className: "grid lg:grid-cols-2 gap-6 items-center",
            style: { marginBottom: "1.5rem" },
            children: [
              // Feature Cards
              p.jsx(_e.div, {
                initial: { opacity: 0, x: -30 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { duration: 0.6 },
                className: "grid grid-cols-1 sm:grid-cols-2 gap-3 auto-rows-fr",
                children: DV.map((e, t) =>
                  p.jsxs(
                    "div",
                    {
                      className:
                        "group bg-white border border-border/60 rounded-2xl hover:-translate-y-1 hover:shadow-md transition-all duration-300 relative overflow-hidden",
                      style: { padding: "1rem" },
                      children: [
                        p.jsx("div", {
                          className: `absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${e.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`,
                        }),

                        p.jsx("div", {
                          className: `w-12 h-12 rounded-xl bg-gradient-to-br ${e.color} flex items-center justify-center text-white shadow-md`,
                          style: { marginBottom: "0.625rem" },
                          children: p.jsx(e.icon, { size: 22 }),
                        }),

                        p.jsx("h4", {
                          className: "text-base font-bold mb-1",
                          children: e.title,
                        }),

                        p.jsx("p", {
                          className:
                            "text-muted-foreground text-sm leading-relaxed",
                          children: e.desc,
                        }),
                      ],
                    },
                    t
                  )
                ),
              }),

              // Call Center Image
              p.jsx(_e.div, {
                initial: { opacity: 0, x: 30 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { duration: 0.6 },
                className: "relative",
                children: p.jsxs("div", {
                  className:
                    "relative rounded-3xl overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.15)] aspect-[4/5]",
                  children: [
                    p.jsx("img", {
                      src: "images/man-working-call-center-with-headphones-computer.webp",
                      alt: "Professional BPO Team",
                      className: "w-full h-full object-cover",
                      loading: "lazy",
                    }),

                    p.jsx("div", {
                      className: "absolute inset-0 tt-ovl",
                    }),

                    p.jsx("div", {
                      className: "absolute bottom-6 left-6 right-6",
                      children: p.jsx("div", {
                        className:
                          "bg-white/10 backdrop-blur-xl border border-white/20 p-5 rounded-2xl tt-light",
                        children: p.jsxs("div", {
                          className: "flex items-center gap-3",
                          children: [
                            p.jsx("div", {
                              className: "flex -space-x-2",
                              children: ["SJ", "DC", "MT"].map((e, t) =>
                                p.jsx(
                                  "div",
                                  {
                                    className:
                                      "w-9 h-9 rounded-full border-2 border-white bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold",
                                    children: e,
                                  },
                                  t
                                )
                              ),
                            }),

                            p.jsxs("div", {
                              children: [
                                p.jsx("div", {
                                  className: "flex gap-0.5",
                                  children: [1, 2, 3, 4, 5].map((e) =>
                                    p.jsx(
                                      tl,
                                      {
                                        size: 12,
                                        className:
                                          "fill-yellow-400 text-yellow-400",
                                      },
                                      e
                                    )
                                  ),
                                }),

                                p.jsx("p", {
                                  className:
                                    "text-white text-sm font-semibold mt-0.5",
                                  children: "Loved by 5000+ Customers",
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                    }),
                  ],
                }),
              }),
            ],
          }),

          // BOTTOM SECTION: Stats Banner
          p.jsxs(_e.div, {
            initial: { opacity: 0, y: 30 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.6 },
            className: "relative rounded-3xl overflow-hidden shadow-xl",
            style: {
              padding: "clamp(1rem, 3vw, 2rem)",
              background:
                "linear-gradient(135deg, #e8e0f7 0%, #dff3e9 55%, #fdebe3 100%)",
            },
            children: [
              // Subtle grid overlay
              p.jsx("div", {
                className:
                  "absolute inset-0 opacity-10 pointer-events-none",
                style: {
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                },
              }),

              // Main Grid
              p.jsxs("div", {
                className:
                  "whyus-stats-layout relative grid grid-cols-1 items-stretch",
                children: [
                  // LEFT: Heading
                  p.jsx("div", {
                    className:
                      "whyus-stats-heading flex flex-col justify-center text-left",
                    children: p.jsxs("div", {
                      className: "space-y-1",
                      children: [
                        p.jsx("h4", {
                          className:
                            "text-2xl md:text-xl lg:text-3xl font-black tracking-tight text-slate-900 leading-snug",
                          children: "Unveiling the Core Metrics:",
                        }),

                        p.jsx("p", {
                          className:
                            "text-slate-600 text-sm lg:text-base font-medium",
                          children: "Tech Twist at a Glance",
                        }),
                      ],
                    }),
                  }),

                  // RIGHT: Stats and Buttons
                  p.jsxs("div", {
                    className:
                      "whyus-stats-content flex flex-col gap-4",
                    children: [
                      // Four stats desktop / two stats mobile
                      p.jsx("div", {
                        className: "whyus-stats-grid",
                        children: k1.map((e, t) =>
                          p.jsxs(
                            "div",
                            {
                              className:
                                "flex flex-col items-start text-left bg-white/40 backdrop-blur-sm p-4 rounded-2xl border border-white/50 shadow-sm min-w-0",
                              children: [
                                p.jsx("div", {
                                  className:
                                    "text-2xl sm:text-3xl lg:text-4xl font-black mb-1 text-slate-900",
                                  children: e.value,
                                }),

                                p.jsx("div", {
                                  className:
                                    "text-xs lg:text-sm font-semibold text-slate-600 leading-snug",
                                  children: e.label,
                                }),
                              ],
                            },
                            t
                          )
                        ),
                      }),

                      // Call and WhatsApp Buttons
                      p.jsxs("div", {
                        className:
                          "flex flex-wrap items-center gap-3 border-t border-slate-900/10",
                        style: { paddingTop: "1rem" },
                        children: [
                          // Phone Button - Header Primary Color
                          p.jsxs("a", {
                            href: "tel:04234551791",
                            className:
                              "whyus-wobble inline-flex items-center justify-center gap-2 bg-primary text-white font-bold px-6 py-3 rounded-full shadow-lg hover:opacity-90 transition-all text-sm",
                            children: [
                              p.jsx(el, { size: 16 }),
                              "Call Us Now",
                            ],
                          }),

                          // WhatsApp Button - Official Green
                          p.jsxs("a", {
                            href: "https://wa.me/923123308055",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className:
                              "whyus-wobble inline-flex items-center justify-center gap-2 text-white font-bold px-6 py-3 rounded-full shadow-lg transition-all text-sm hover:brightness-95",
                            style: {
                              backgroundColor: "#25D366",
                              animationDelay: "0.5s",
                            },
                            children: [
                              // Official WhatsApp icon
                              p.jsx("svg", {
                                xmlns: "http://www.w3.org/2000/svg",
                                viewBox: "0 0 24 24",
                                width: 18,
                                height: 18,
                                fill: "currentColor",
                                children: p.jsx("path", {
                                  d: "M20.52 3.48A11.87 11.87 0 0 0 12.08 0C5.48 0 .11 5.37.11 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.2-1.63a11.93 11.93 0 0 0 5.88 1.5h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.21-3.54-8.42ZM12.09 21.83a9.87 9.87 0 0 1-5.03-1.37l-.36-.21-3.68.97.98-3.59-.23-.37a9.85 9.85 0 0 1-1.51-5.28c0-5.46 4.44-9.9 9.9-9.9 2.65 0 5.14 1.03 7.01 2.9a9.84 9.84 0 0 1 2.89 7.01c0 5.46-4.44 9.9-9.9 9.9Zm5.43-7.41c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.18.2-.35.23-.65.08-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.23 5.14 4.53.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.73 2.02-1.43.25-.7.25-1.3.18-1.43-.08-.12-.28-.2-.58-.35Z",
                                }),
                              }),

                              "WhatsApp Chat",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

export { WhyUs };