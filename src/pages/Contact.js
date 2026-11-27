
import { SEO } from "../components/SEO.js";
import { Qt } from "../components/ui.js";
import { Footer } from "../layout/Footer.js";
import { Navbar } from "../layout/Navbar.js";
import {
  A, BC, FC, GC, Jj, LC, Mu, Ni, Qm, XC, _e, cg, cp,
  dS, el, ge, gr, ip, ls, ms, nS, op, p, pr, rp, rr
} from "../lib/vendor.js";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyuihW7oobBQN27qNczFJIccrCXibS5Saw6VE8wmmRRIUwlU4c5nIfkMwbtBie-LqGC/exec";

const WHATSAPP_NUMBER = "923123308055";

const EL = GC({
  name: ls().min(1, "Name is required").max(255),
  email: ls().email("Invalid email address"),
  phone: ls().min(10, "Phone number is too short").max(20).optional().or(FC("")),
  company: ls().optional().or(FC("")),
  service: ls().min(1, "Please select a service"),
  message: ls().min(10, "Message must be at least 10 characters").max(5e3)
});

const AL = [
  "Inbound Call Center",
  "Outbound Call Center",
  "Taxi Dispatch Services",
  "Order Taking & Booking",
  "POS for Grocery",
  "POS for Restaurant",
  "POS for Pharmacy",
  "PABX & Hardware Integration",
  "Barcode Solutions",
  "Biometric Attendance",
  "Other / General Inquiry"
];

const NL = [
  {
    icon: gr,
    title: "Call Us Directly",
    value: "042-34551791",
    sub: "Available 24/7",
    color: "from-blue-500 to-cyan-400",
    link: "tel:04234551791",
    bg: "bg-blue-50"
  },
  {
    icon: Mu,
    title: "Email Us",
    value: "admin@techtwistglobal.com",
    sub: "Response within 2 business hours",
    color: "from-violet-500 to-purple-400",
    link: "mailto:admin@techtwistglobal.com",
    bg: "bg-violet-50"
  },
  {
    icon: rp,
    title: "Visit Our Office",
    value: "Office #312, Eden Tower, Main Boulevard Gulberg III, Lahore",
    sub: "Mon–Sat, 10am–7pm PKT",
    color: "from-emerald-500 to-teal-400",
    link: "https://www.google.com/maps/search/?api=1&query=Eden+Tower+Main+Boulevard+Gulberg+III+Lahore",
    bg: "bg-emerald-50"
  }
];

const _L = [
  { icon: ip, text: "Response within 2 hours" },
  { icon: Jj, text: "Dedicated account manager" },
  { icon: pr, text: "Free consultation call" },
  { icon: el, text: "Serving 3+ countries" },
  { icon: op, text: "No commitment required" },
  { icon: ms, text: "Quick onboarding process" }
];

function createWhatsAppLink(data) {
  const message = [
    "Hello Tech Twist Global, I would like to discuss your services.",
    "",
    `Name: ${data.name || ""}`,
    `Company: ${data.company || "Not provided"}`,
    `Service: ${data.service || ""}`,
    `Email: ${data.email || ""}`,
    `Phone: ${data.phone || "Not provided"}`,
    `Requirements: ${data.message || ""}`
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function ContactPage() {
  const [, e] = Ni();
  const { toast: t } = Qm();
  const [s, i] = ge.useState(false);

  A.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const r = LC({
    resolver: BC(EL),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      message: ""
    }
  });

  const l = async (u) => {
    if (s) return;

    i(true);

    const payload = {
      name: (u.name || "").trim(),
      email: (u.email || "").trim(),
      phone: u.phone || "",
      company: (u.company || "").trim(),
      service: u.service,
      plan: "",
      message: (u.message || "").trim(),
      page: window.location.href,
      submittedAt: new Date().toISOString()
    };

    const whatsappUrl = createWhatsAppLink(payload);

    // Open WhatsApp immediately from the user's submit action.
    // Opening the tab here helps prevent popup blocking.
    const whatsappTab = window.open("about:blank", "_blank");

    if (whatsappTab) {
      whatsappTab.opener = null;
      whatsappTab.location.href = whatsappUrl;
    }

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(payload),
        keepalive: true
      });

      r.reset();

      t({
        title: "Message Submitted",
        description: "Thank you! Our team will contact you shortly."
      });

      if (!whatsappTab) {
        window.location.href = whatsappUrl;
      }

    } catch (error) {
      console.error("Contact form submission error:", error);

      t({
        title: "Submission Error",
        description: "Your request could not be sent. Please check your internet connection and try again."
      });

      if (whatsappTab) {
        whatsappTab.close();
      }

    } finally {
      i(false);
    }
  };

  return p.jsxs("div", {
    className: "min-h-screen bg-background",
    children: [
      p.jsx(SEO, {
        title: "Contact Us | Get a Free Quote  Tech Twist Global",
        description: "Contact Tech Twist Global for a free consultation. Reach our BPO and tech solutions team via phone, email, or our contact form. Office in Lahore, Pakistan. 24/7 support available.",
        keywords: "contact Tech Twist Global, BPO services quote, call center outsourcing Pakistan, free consultation BPO, Tech Twist Lahore contact",
        canonical: "https://techtwistglobal.com/contact",
        structuredData: {
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Tech Twist Global",
          url: "https://techtwistglobal.com/contact",
          description: "Get in touch with Tech Twist Global for BPO and technology services.",
          mainEntity: {
            "@type": "Organization",
            name: "Tech Twist Global",
            telephone: "+92-42-34551791",
            email: "admin@techtwistglobal.com",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Office #312, Eden Tower, Main Boulevard Gulberg III",
              addressLocality: "Lahore",
              addressCountry: "PK"
            }
          }
        }
      }),

      p.jsx(Navbar, {}),

      p.jsxs("div", {
        className: "relative pt-32 pb-20 overflow-hidden tt-light",
        style: {
          background: "linear-gradient(135deg, #dff3e9 0%, #e8e0f7 55%, #fdebe3 100%)"
        },
        children: [
          p.jsx("div", {
            className: "absolute inset-0 opacity-10",
            style: {
              backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundSize: "40px 40px"
            }
          }),

          p.jsx("div", {
            className: "absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full opacity-15 pointer-events-none",
            style: {
              background: "radial-gradient(circle, #8b5fcf 0%, transparent 70%)"
            }
          }),

          p.jsx("div", {
            className: "absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full opacity-10 pointer-events-none",
            style: {
              background: "radial-gradient(circle, #9d77d6 0%, transparent 70%)"
            }
          }),

          p.jsxs("div", {
            className: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [
              p.jsxs("button", {
                onClick: () => e("/"),
                className: "inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-semibold mb-10 group",
                children: [
                  p.jsx(nS, {
                    size: 16,
                    className: "group-hover:-translate-x-1 transition-transform"
                  }),
                  "Back to Home"
                ]
              }),

              p.jsxs(_e.div, {
                initial: { opacity: 0, y: 30 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.7 },
                className: "text-center max-w-3xl mx-auto",
                children: [
                  p.jsxs("div", {
                    className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-semibold mb-6",
                    children: [
                      p.jsxs("span", {
                        className: "relative flex h-2 w-2",
                        children: [
                          p.jsx("span", {
                            className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"
                          }),
                          p.jsx("span", {
                            className: "relative inline-flex rounded-full h-2 w-2 bg-indigo-400"
                          })
                        ]
                      }),
                      "Get Your Free Quote Today"
                    ]
                  }),

                  p.jsxs("h1", {
                    className: "text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6",
                    children: [
                      "Let's Build Something ",
                      p.jsx("span", {
                        className: "text-gradient",
                        children: "Great Together"
                      })
                    ]
                  }),

                  p.jsx("p", {
                    className: "text-slate-400 text-lg leading-relaxed",
                    children: "Tell us about your project and we'll craft a tailored solution. No commitment just a conversation about how we can help your business grow."
                  })
                ]
              })
            ]
          }),

          p.jsx("div", {
            className: "absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent"
          })
        ]
      }),

      p.jsx("div", {
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10 mb-16",
        children: p.jsx("div", {
          className: "grid md:grid-cols-3 gap-5",
          children: NL.map((u, d) =>
            p.jsxs(_e.a, {
              href: u.link,
              target: u.link.startsWith("http") ? "_blank" : void 0,
              rel: "noopener noreferrer",
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: d * 0.1, duration: 0.5 },
              className: "group flex items-start gap-4 p-6 bg-white border border-border/60 rounded-2xl hover:-translate-y-1 hover:shadow-lg transition-all duration-300 relative overflow-hidden",
              children: [
                p.jsx("div", {
                  className: `absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${u.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`
                }),

                p.jsx("div", {
                  className: `w-12 h-12 rounded-xl bg-gradient-to-br ${u.color} flex items-center justify-center text-white flex-shrink-0 shadow-md`,
                  children: p.jsx(u.icon, { size: 20 })
                }),

                p.jsxs("div", {
                  children: [
                    p.jsx("h3", {
                      className: "font-bold text-foreground mb-0.5",
                      children: u.title
                    }),
                    p.jsx("p", {
                      className: "text-muted-foreground text-sm leading-relaxed",
                      children: u.value
                    }),
                    p.jsx("p", {
                      className: "text-primary text-xs font-semibold mt-1",
                      children: u.sub
                    })
                  ]
                })
              ]
            }, d)
          )
        })
      }),

      p.jsx("div", {
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24",
        children: p.jsxs("div", {
          className: "grid lg:grid-cols-3 gap-10",
          children: [
            p.jsx(_e.div, {
              initial: { opacity: 0, x: -30 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.6, delay: 0.2 },
              className: "lg:col-span-2",
              children: p.jsxs("div", {
                className: "bg-white border border-border/60 rounded-3xl p-8 md:p-10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)]",
                children: [
                  p.jsxs("div", {
                    className: "mb-8",
                    children: [
                      p.jsx("h2", {
                        className: "text-3xl font-black text-foreground mb-2",
                        children: "Send Us a Message"
                      }),
                      p.jsx("p", {
                        className: "text-muted-foreground text-sm",
                        children: "Fill out the form below and our team will reach out promptly."
                      })
                    ]
                  }),

                  p.jsxs("form", {
                    onSubmit: r.handleSubmit(l),
                    className: "space-y-5",
                    children: [
                      p.jsxs("div", {
                        className: "grid md:grid-cols-2 gap-5",
                        children: [
                          p.jsxs("div", {
                            className: "space-y-1.5",
                            children: [
                              p.jsxs("label", {
                                className: "text-sm font-semibold text-foreground",
                                children: [
                                  "Full Name ",
                                  p.jsx("span", {
                                    className: "text-destructive",
                                    children: "*"
                                  })
                                ]
                              }),
                              p.jsx(rr, {
                                placeholder: "",
                                ...r.register("name"),
                                className: `h-12 bg-secondary/50 border-transparent focus:bg-white focus:border-primary/30 transition-all rounded-xl px-4 ${r.formState.errors.name ? "border-destructive" : ""}`
                              }),
                              r.formState.errors.name && p.jsx("p", {
                                className: "text-destructive text-xs font-medium",
                                children: r.formState.errors.name.message
                              })
                            ]
                          }),

                          p.jsxs("div", {
                            className: "space-y-1.5",
                            children: [
                              p.jsxs("label", {
                                className: "text-sm font-semibold text-foreground",
                                children: [
                                  "Email Address ",
                                  p.jsx("span", {
                                    className: "text-destructive",
                                    children: "*"
                                  })
                                ]
                              }),
                              p.jsx(rr, {
                                type: "email",
                                placeholder: "",
                                ...r.register("email"),
                                className: `h-12 bg-secondary/50 border-transparent focus:bg-white focus:border-primary/30 transition-all rounded-xl px-4 ${r.formState.errors.email ? "border-destructive" : ""}`
                              }),
                              r.formState.errors.email && p.jsx("p", {
                                className: "text-destructive text-xs font-medium",
                                children: r.formState.errors.email.message
                              })
                            ]
                          })
                        ]
                      }),

                      p.jsxs("div", {
                        className: "grid md:grid-cols-2 gap-5",
                        children: [
                          p.jsxs("div", {
                            className: "space-y-1.5 phone-input-container",
                            children: [
                              p.jsx("label", {
                                className: "text-sm font-semibold text-foreground",
                                children: "Phone Number"
                              }),
                              p.jsx(XC, {
                                defaultCountry: "pk",
                                value: r.watch("phone"),
                                onChange: (u) => r.setValue("phone", u, {
                                  shouldValidate: true,
                                  shouldDirty: true
                                }),
                                className: "w-full",
                                inputClassName: "!flex !h-12 !w-full !rounded-xl !border-transparent !bg-secondary/50 !px-4 !py-2 !text-sm !transition-all focus:!bg-white focus:!border-primary/30 !outline-none !text-foreground",
                                countrySelectorStyleProps: {
                                  buttonClassName: "!flex !h-12 !rounded-xl !border-transparent !bg-secondary/50 !px-3 !mr-2 !transition-all hover:!bg-secondary/80"
                                }
                              })
                            ]
                          }),

                          p.jsxs("div", {
                            className: "space-y-1.5",
                            children: [
                              p.jsx("label", {
                                className: "text-sm font-semibold text-foreground",
                                children: "Company Name"
                              }),
                              p.jsx(rr, {
                                placeholder: "",
                                ...r.register("company"),
                                className: "h-12 bg-secondary/50 border-transparent focus:bg-white focus:border-primary/30 transition-all rounded-xl px-4"
                              })
                            ]
                          })
                        ]
                      }),

                      p.jsxs("div", {
                        className: "space-y-1.5",
                        children: [
                          p.jsxs("label", {
                            className: "text-sm font-semibold text-foreground",
                            children: [
                              "Service You're Interested In ",
                              p.jsx("span", {
                                className: "text-destructive",
                                children: "*"
                              })
                            ]
                          }),
                          p.jsxs("select", {
                            ...r.register("service"),
                            className: `w-full h-12 bg-secondary/50 border border-transparent focus:bg-white focus:border-primary/30 transition-all rounded-xl px-4 text-sm text-foreground outline-none cursor-pointer ${r.formState.errors.service ? "border-destructive" : ""}`,
                            children: [
                              p.jsx("option", {
                                value: "",
                                children: "Select a service"
                              }),
                              AL.map((u) =>
                                p.jsx("option", {
                                  value: u,
                                  children: u
                                }, u)
                              )
                            ]
                          }),
                          r.formState.errors.service && p.jsx("p", {
                            className: "text-destructive text-xs font-medium",
                            children: r.formState.errors.service.message
                          })
                        ]
                      }),

                      p.jsxs("div", {
                        className: "space-y-1.5",
                        children: [
                          p.jsxs("label", {
                            className: "text-sm font-semibold text-foreground",
                            children: [
                              "Tell Us About Your Needs ",
                              p.jsx("span", {
                                className: "text-destructive",
                                children: "*"
                              })
                            ]
                          }),
                          p.jsx(cg, {
                            placeholder: "",
                            ...r.register("message"),
                            className: `min-h-[150px] bg-secondary/50 border-transparent focus:bg-white focus:border-primary/30 transition-all rounded-xl p-4 resize-none ${r.formState.errors.message ? "border-destructive" : ""}`
                          }),
                          r.formState.errors.message && p.jsx("p", {
                            className: "text-destructive text-xs font-medium",
                            children: r.formState.errors.message.message
                          })
                        ]
                      }),

                      p.jsx(Qt, {
                        type: "submit",
                        size: "lg",
                        disabled: s,
                        className: "w-full h-14 text-base font-bold rounded-xl btn-shine text-white border-0 shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all",
                        children: s
                          ? p.jsxs(p.Fragment, {
                              children: [
                                p.jsx(dS, {
                                  className: "mr-2 h-5 w-5 animate-spin"
                                }),
                                " Sending your message..."
                              ]
                            })
                          : p.jsxs(p.Fragment, {
                              children: [
                                p.jsx(cp, {
                                  className: "mr-2 h-5 w-5"
                                }),
                                " Send Message"
                              ]
                            })
                      }),

                      p.jsxs("p", {
                        className: "text-center text-muted-foreground text-xs",
                        children: [
                          "By submitting this form, you agree to our",
                          " ",
                          p.jsx("a", {
                            href: "#",
                            className: "text-primary hover:underline",
                            children: "Privacy Policy"
                          }),
                          ". We never share your data."
                        ]
                      })
                    ]
                  })
                ]
              })
            }),

            p.jsxs(_e.div, {
              initial: { opacity: 0, x: 30 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.6, delay: 0.3 },
              className: "space-y-6",
              children: [
                p.jsxs("div", {
                  className: "bg-white border border-border/60 rounded-3xl p-8 shadow-sm",
                  children: [
                    p.jsx("h3", {
                      className: "text-xl font-black text-foreground mb-6",
                      children: "Why Work With Us?"
                    }),
                    p.jsx("ul", {
                      className: "space-y-4",
                      children: _L.map((u, d) =>
                        p.jsxs("li", {
                          className: "flex items-center gap-3",
                          children: [
                            p.jsx("div", {
                              className: "w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0",
                              children: p.jsx(u.icon, { size: 16 })
                            }),
                            p.jsx("span", {
                              className: "text-sm font-semibold text-foreground",
                              children: u.text
                            })
                          ]
                        }, d)
                      )
                    })
                  ]
                }),

                p.jsxs("div", {
                  className: "rounded-3xl p-8 text-white relative overflow-hidden tt-light",
                  style: {
                    background: "linear-gradient(135deg, #e8e0f7 0%, #dff3e9 55%, #fdebe3 100%)"
                  },
                  children: [
                    p.jsx("div", {
                      className: "absolute inset-0 opacity-10",
                      style: {
                        backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                        backgroundSize: "30px 30px"
                      }
                    }),
                    p.jsxs("div", {
                      className: "relative z-10",
                      children: [
                        p.jsx("p", {
                          className: "text-indigo-300 text-xs font-bold uppercase tracking-widest mb-6",
                          children: "Our Track Record"
                        }),
                        p.jsx("div", {
                          className: "grid grid-cols-2 gap-5",
                          children: [
                            { value: "5000+", label: "Customers Served" },
                            { value: "4+", label: "Years Experience" },
                            { value: "99%", label: "Satisfaction Rate" },
                            { value: "24/7", label: "Support" }
                          ].map((u, d) =>
                            p.jsxs("div", {
                              className: "text-center p-3 bg-white/5 rounded-2xl",
                              children: [
                                p.jsx("div", {
                                  className: "text-2xl font-black text-white",
                                  children: u.value
                                }),
                                p.jsx("div", {
                                  className: "text-xs text-slate-400 font-medium mt-0.5",
                                  children: u.label
                                })
                              ]
                            }, d)
                          )
                        })
                      ]
                    })
                  ]
                }),

                p.jsxs("a", {
                  href: "https://wa.me/923123308055",
                  target: "_blank",
                  rel: "noreferrer",
                  className: "flex items-center gap-4 p-6 rounded-3xl border border-green-200 bg-green-50 hover:bg-green-100 hover:-translate-y-0.5 transition-all duration-300 group",
                  children: [
                    p.jsx("div", {
                      className: "w-12 h-12 rounded-2xl bg-green-500 flex items-center justify-center text-white shadow-lg flex-shrink-0",
                      children: p.jsx("svg", {
                        viewBox: "0 0 24 24",
                        className: "w-6 h-6 fill-white",
                        children: p.jsx("path", {
                          d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
                        })
                      })
                    }),
                    p.jsxs("div", {
                      children: [
                        p.jsx("p", {
                          className: "font-bold text-green-800 text-sm",
                          children: "Chat on WhatsApp"
                        }),
                        p.jsx("p", {
                          className: "text-green-600 text-xs mt-0.5",
                          children: "Get instant response from our team"
                        })
                      ]
                    })
                  ]
                })
              ]
            })
          ]
        })
      }),

      p.jsx(Footer, {})
    ]
  });
}

export {
  ContactPage
};