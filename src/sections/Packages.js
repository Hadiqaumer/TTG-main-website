import { Qt } from "../components/ui.js";
import { _e, ms, p, zj } from "../lib/vendor.js";

const plans = [
  {
    name: "Starter",
    subtitle: "START SMALL",
    price: "$999",
    period: "/ month",
    description: "Everything you need to start outsourcing your operations.",
    color: "from-blue-500 to-cyan-400",
    accent: "#3b82f6",
    features: [
      "1 Dedicated Agent",
      "8 hours/day coverage",
      "Email + chat Support",
      "Weekly Performance report",
      "Basic Training included",
      "CRM Access",
    ],
  },
  {
    name: "Growth",
    subtitle: "SCALE YOUR BUSINESS",
    price: "$2,499",
    period: "/ month",
    description: "More coverage, more control, and a team built to grow with you.",
    color: "from-violet-500 to-purple-400",
    accent: "#8b5fcf",
    popular: true,
    features: [
      "2 Dedicated agents",
      "Phone + Email + chat Support",
      "16 Hours/Day coverage",
      "Dedicated team leader",
      "Daily Performance report",
      "Call recording + QA",
      "CRM integration (HubSpot+Zoho)",
      "Priority onboarding",
    ],
  },
  {
    name: "Premium",
    subtitle: "GO ENTERPRISE",
    price: "$4,499",
    period: "/ month",
    description: "Complete operational support for businesses ready to scale.",
    color: "from-emerald-500 to-teal-400",
    accent: "#10b981",
    features: [
      "5+ Dedicated agents",
      "24/7 Full coverage",
      "Omnichannel Support (call, chat, email, whatsapp)",
      "Dedicated Supervisor + QA team",
      "Advance Reporting Dashboard",
      "Monthly strategy meetings",
      "SLA Guarantee (99%)",
    ],
  },
];

// All spacing is written as plain CSS (scoped to #packages) so it does not depend on which
// Tailwind classes exist in the compiled stylesheet.
const PK_CSS = `
#packages{padding-top:32px;padding-bottom:32px}
#packages .tt-pk-head{margin-bottom:24px}
#packages .tt-pk-badge{margin-bottom:10px}
#packages .tt-pk-lead{margin-top:10px}
#packages .tt-pk-grid{gap:20px}
#packages .tt-pk-top{padding:28px 22px 16px}
#packages .tt-pk-row{margin-bottom:14px}
#packages .tt-pk-desc{min-height:40px;margin-top:6px}
#packages .tt-pk-price{margin:0 20px;padding:16px 20px}
#packages .tt-pk-price-label{margin-bottom:6px}
#packages .tt-pk-feat{padding:20px 22px 22px}
#packages .tt-pk-feat-head{margin-bottom:12px}
#packages .tt-pk-rule{margin-bottom:12px}
#packages .tt-pk-list{display:flex;flex-direction:column;gap:10px;margin:0 0 18px 0;padding:0;list-style:none;flex:1 1 auto}
#packages .tt-pk-note{margin-top:10px}
#packages .tt-pk-more{margin-top:24px}
@media (min-width:640px){
  #packages .tt-pk-top{padding:30px 26px 16px}
  #packages .tt-pk-price{margin:0 24px}
  #packages .tt-pk-feat{padding:20px 26px 24px}
}
`;

function Packages() {
  const goToContact = () => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return p.jsxs("section", {
    id: "packages",
    className: "relative overflow-hidden bg-white",

    children: [
      p.jsx("style", { children: PK_CSS }),

      // Background decorations
      p.jsx("div", {
        className:
          "absolute -top-40 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-40 pointer-events-none",
        style: { background: "#e8e0f7" },
      }),

      p.jsx("div", {
        className:
          "absolute bottom-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-40 pointer-events-none",
        style: { background: "#dff3e9" },
      }),

      p.jsxs("div", {
        className:
          "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",

        children: [
          // Header
          p.jsxs(_e.div, {
            initial: { opacity: 0, y: 25 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },

            className: "tt-pk-head text-center max-w-3xl mx-auto",

            children: [
              p.jsxs("div", {
                className:
                  "tt-pk-badge inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-[0.2em]",

                children: [
                  p.jsx("span", {
                    className: "w-8 h-0.5 bg-primary rounded-full",
                  }),
                  "Our Pricing",
                  p.jsx("span", {
                    className: "w-8 h-0.5 bg-primary rounded-full",
                  }),
                ],
              }),

              p.jsxs("h2", {
                className:
                  "text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 leading-[1.1]",

                children: [
                  "Invest In Your ",
                  p.jsx("span", {
                    className: "text-gradient-warm",
                    children: "Growth.",
                  }),
                ],
              }),

              p.jsx("p", {
                className:
                  "tt-pk-lead text-base md:text-lg text-slate-500 leading-relaxed",

                children:
                  "Flexible outsourcing solutions designed around your business goals. Choose your level of support and start growing.",
              }),
            ],
          }),

          // New pricing layout
          p.jsx("div", {
            className:
              "tt-pk-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-stretch",

            children: plans.map((plan, index) =>
              p.jsx(
                _e.div,
                {
                  initial: {
                    opacity: 0,
                    y: 35,
                  },
                  whileInView: {
                    opacity: 1,
                    y: 0,
                  },
                  viewport: { once: true },
                  transition: {
                    duration: 0.55,
                    delay: index * 0.12,
                  },

                  className:
                    "h-full min-w-0 " +
                    (plan.popular
                      ? "md:col-span-2 lg:col-span-1 lg:scale-[1.04] lg:-my-3 lg:z-10"
                      : ""),

                  children: p.jsxs("div", {
                    className:
                      "h-full flex flex-col relative overflow-hidden rounded-[28px] border transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl " +
                      (plan.popular
                        ? "border-purple-300 shadow-2xl shadow-purple-200/50"
                        : "border-slate-200 shadow-xl shadow-slate-200/60"),

                    style: {
                      background: plan.popular
                        ? "linear-gradient(145deg, #e8e0f7 0%, #f8f5ff 48%, #dff3e9 100%)"
                        : "linear-gradient(145deg, #ffffff 0%, #fafbff 100%)",
                    },

                    children: [
                      // Card top area
                      p.jsxs("div", {
                        className: "relative tt-pk-top",

                        children: [
                          // Popular label
                          plan.popular &&
                            p.jsx("div", {
                              className:
                                "absolute top-0 right-6 px-4 py-2 rounded-b-xl bg-gradient-to-r from-violet-600 to-purple-500 text-white text-[10px] font-black tracking-widest uppercase shadow-lg",

                              children: "★ Most Popular",
                            }),

                          // Plan number and category
                          p.jsxs("div", {
                            className:
                              "tt-pk-row flex items-center justify-between",

                            children: [
                              p.jsx("div", {
                                className:
                                  "w-12 h-12 rounded-2xl bg-gradient-to-br " +
                                  plan.color +
                                  " flex items-center justify-center text-white text-lg font-black shadow-lg",

                                children: "0" + (index + 1),
                              }),

                              p.jsx("span", {
                                className:
                                  "text-[10px] font-black tracking-[0.16em] uppercase px-3 py-2 rounded-full border border-white/80 bg-white/60 text-slate-600",

                                children: plan.subtitle,
                              }),
                            ],
                          }),

                          // Plan title
                          p.jsx("h3", {
                            className:
                              "text-3xl font-black text-slate-900",

                            children: plan.name + " Plan",
                          }),

                          p.jsx("p", {
                            className:
                              "tt-pk-desc text-sm text-slate-500 leading-relaxed",

                            children: plan.description,
                          }),
                        ],
                      }),

                      // Price block
                      p.jsxs("div", {
                        className:
                          "tt-pk-price rounded-2xl relative overflow-hidden",

                        style: {
                          background: plan.popular
                            ? "linear-gradient(135deg, #7952b3, #a27ad8)"
                            : plan.name === "Starter"
                              ? "linear-gradient(135deg, #e7f1ff, #dceeff)"
                              : "linear-gradient(135deg, #e1f7ed, #d5f3e5)",
                        },

                        children: [
                          p.jsx("div", {
                            className:
                              "absolute -right-8 -top-12 w-32 h-32 rounded-full border border-current opacity-10",
                          }),

                          p.jsx("p", {
                            className:
                              "tt-pk-price-label text-xs font-bold uppercase tracking-widest " +
                              (plan.popular
                                ? "text-white/80"
                                : "text-slate-500"),

                            children: "Monthly Investment",
                          }),

                          p.jsxs("div", {
                            className:
                              "flex flex-wrap items-baseline gap-2 relative z-10",

                            children: [
                              p.jsx("span", {
                                className:
                                  "text-4xl sm:text-5xl font-black tracking-tight " +
                                  (plan.popular
                                    ? "text-white"
                                    : "text-slate-900"),

                                children: plan.price,
                              }),

                              p.jsx("span", {
                                className:
                                  "text-sm font-semibold " +
                                  (plan.popular
                                    ? "text-white/75"
                                    : "text-slate-500"),

                                children: plan.period,
                              }),
                            ],
                          }),
                        ],
                      }),

                      // Features area
                      p.jsxs("div", {
                        className: "tt-pk-feat flex-1 flex flex-col",

                        children: [
                          p.jsxs("div", {
                            className:
                              "tt-pk-feat-head flex items-center justify-between",

                            children: [
                              p.jsx("h4", {
                                className:
                                  "text-sm font-black uppercase tracking-wider text-slate-800",

                                children: "What's Included",
                              }),

                              p.jsx("span", {
                                className:
                                  "text-xs font-bold text-slate-400",

                                children:
                                  plan.features.length + " Benefits",
                              }),
                            ],
                          }),

                          p.jsx("div", {
                            className: "tt-pk-rule h-px bg-slate-200/80",
                          }),

                          p.jsx("ul", {
                            className: "tt-pk-list",

                            children: plan.features.map((feature, i) =>
                              p.jsxs(
                                "li",
                                {
                                  className:
                                    "flex items-start gap-3 text-sm text-slate-700 leading-relaxed",

                                  children: [
                                    p.jsx("span", {
                                      className:
                                        "mt-0.5 w-5 h-5 flex-shrink-0 rounded-full bg-gradient-to-br " +
                                        plan.color +
                                        " flex items-center justify-center shadow-sm",

                                      children: p.jsx(zj, {
                                        className:
                                          "w-3 h-3 text-white",
                                      }),
                                    }),

                                    p.jsx("span", {
                                      className: "font-medium",
                                      children: feature,
                                    }),
                                  ],
                                },
                                i
                              )
                            ),
                          }),

                          // CTA
                          p.jsx(Qt, {
                            onClick: goToContact,
                            size: "lg",

                            className:
                              "w-full h-14 rounded-xl font-bold text-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 " +
                              (plan.popular
                                ? "btn-shine text-white border-0 shadow-lg shadow-purple-500/25"
                                : "bg-slate-900 text-white border-0 hover:bg-slate-800"),

                            children: p.jsxs("span", {
                              className:
                                "flex items-center justify-center gap-2",

                              children: [
                                p.jsx(ms, {
                                  className: "w-4 h-4",
                                }),

                                "Get Started",
                              ],
                            }),
                          }),

                          p.jsx("p", {
                            className:
                              "tt-pk-note text-center text-[11px] text-slate-400 font-medium",

                            children:
                              "Let's build something great together.",
                          }),
                        ],
                      }),
                    ],
                  }),
                },
                plan.name
              )
            ),
          }),

          // Bottom CTA
          p.jsxs("div", {
            className: "tt-pk-more text-center",

            children: [
              p.jsx("p", {
                className:
                  "text-slate-500 text-sm mb-2",

                children:
                  "Looking for something more customized?",
              }),

              p.jsx("button", {
                onClick: goToContact,

                className:
                  "inline-flex items-center gap-2 font-bold text-primary hover:gap-4 transition-all duration-300",

                children: [
                  "Talk to Our Team",
                  p.jsx(ms, {
                    className: "w-4 h-4",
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

export { Packages };