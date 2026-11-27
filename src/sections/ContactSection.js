import { Qt } from "../components/ui.js";
import {
  BC, FC, GC, LC, Mu, Qm, XC, _e, cg, cp, dS, ge,
  gr, ip, ls, p, rp, rr
} from "../lib/vendor.js";

/* -------------------------------------------------------
   SETTINGS
------------------------------------------------------- */

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyuihW7oobBQN27qNczFJIccrCXibS5Saw6VE8wmmRRIUwlU4c5nIfkMwbtBie-LqGC/exec";

const WHATSAPP_NUMBER = "923123308055";
const DRAFT_KEY = "tt-contact-draft-v1";

/* -------------------------------------------------------
   FORM DATA
------------------------------------------------------- */

const SERVICES = [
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

const DEFAULTS = {
  service: "",
  name: "",
  email: "",
  phone: "",
  company: "",
  message: ""
};

const xL = GC({
  service: ls().min(1, "Please choose a service"),
  name: ls().min(1, "Name is required").max(255),
  email: ls().email("Invalid email address"),
  phone: ls().max(20).optional().or(FC("")),
  company: ls().optional().or(FC("")),
  message: ls()
    .min(10, "Please tell us what you need (at least 10 characters)")
    .max(5000)
});

const bL = [
  {
    icon: gr,
    title: "Call Us",
    value: "042-34551791",
    sub: "Available 24/7",
    color: "from-blue-500 to-cyan-400",
    link: "tel:04234551791"
  },
  {
    icon: Mu,
    title: "Email Us",
    value: "admin@techtwistglobal.com",
    sub: "Fast Response Guaranteed",
    color: "from-violet-500 to-purple-400",
    link: "mailto:admin@techtwistglobal.com"
  },
  {
    icon: rp,
    title: "Visit Us",
    value: "Office #312 Eden Tower, Main Boulevard Gulberg III, Lahore",
    sub: "Mon–Sat, 10am–7pm",
    color: "from-emerald-500 to-teal-400",
    link: "https://www.google.com/maps/search/?api=1&query=Eden+Tower+Main+Boulevard+Gulberg+III+Lahore"
  }
];

/* -------------------------------------------------------
   HELPERS
------------------------------------------------------- */

function digitsOf(value) {
  return (value || "").replace(/\D/g, "");
}

// Phone number is optional.
// Empty value and country code only are allowed.
function phoneProblem(value) {
  const digits = digitsOf(value);

  if (!digits || digits.length <= 4) {
    return "";
  }

  if (digits.length < 10) {
    return "Phone number is too short";
  }

  return "";
}

function readDraft() {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

function writeDraft(data) {
  try {
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
  } catch (error) {
    // The form still works if storage is unavailable.
  }
}

function clearDraft() {
  try {
    window.localStorage.removeItem(DRAFT_KEY);
  } catch (error) {
    // Ignore storage errors.
  }
}

function waLink(data) {
  const lines = [
    "Hello Tech Twist Global, I just submitted a request from your website.",
    "",
    "Name: " + (data.name || ""),
    "Company: " + (data.company || "Not provided"),
    "Service: " + (data.service || ""),
    "Email: " + (data.email || ""),
    "Phone: " + (data.phone || "Not provided"),
    "",
    "Requirements: " + (data.message || "")
  ];

  return (
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(lines.join("\n"))
  );
}

// Submit the lead to Google Apps Script.
// no-cors avoids the browser CORS response-reading issue.
// It does not allow the frontend to verify the actual sheet response.
async function sendLead(payload) {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error("Google Apps Script URL is missing.");
  }

  await fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify(payload),
    keepalive: true
  });
}

function track(plan, service) {
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", {
        event_category: "contact_form",
        service,
        plan: plan || ""
      });
    }

    if (typeof window.fbq === "function") {
      window.fbq("track", "Lead");
    }
  } catch (error) {
    // Analytics must never interrupt form submission.
  }
}

/* -------------------------------------------------------
   STYLES
------------------------------------------------------- */

const CF_CSS = `
/* Section + page layout: heading and contact cards on the left, form on the right */
#contact{padding-top:32px;padding-bottom:32px}
#contact .cf-layout{display:grid;grid-template-columns:minmax(0,1fr);grid-template-areas:"head" "form" "cards";gap:20px}
#contact .cf-area-head{grid-area:head;min-width:0}
#contact .cf-area-form{grid-area:form;min-width:0}
#contact .cf-area-cards{grid-area:cards;min-width:0}
@media (min-width:1024px){
  #contact .cf-layout{grid-template-columns:minmax(0,5fr) minmax(0,7fr);grid-template-areas:"head form" "cards form";grid-template-rows:auto 1fr;column-gap:32px;row-gap:20px;align-items:start}
}
#contact .cf-badge{margin-bottom:10px}
#contact .cf-title{margin-bottom:10px}
#contact .cf-cards{display:flex;flex-direction:column;gap:12px}
#contact .cf-cards a{padding:14px 16px;gap:14px}
#contact .cf-card{padding:20px}
@media (min-width:768px){#contact .cf-card{padding:28px}}

#contact .cf-head{margin-bottom:16px}
#contact .cf-head h4{font-size:22px;font-weight:900;color:#161C5B;line-height:1.2;margin:0}
#contact .cf-head p{font-size:14px;color:#64748b;margin:6px 0 0}
#contact .cf-pane{animation:cfIn .35s ease both}
@keyframes cfIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}

#contact .cf-field{display:flex;flex-direction:column;gap:6px}
#contact .cf-label{font-size:14px;font-weight:600;color:#161C5B}
#contact .cf-label em{font-style:normal;font-weight:500;color:#94a3b8;font-size:12px;margin-left:6px}
#contact .cf-req{color:#e11d48;margin-left:2px}

#contact .cf-wrap{position:relative}
#contact .cf-wrap input{padding-right:42px}
#contact .cf-ok{position:absolute;right:14px;top:50%;transform:translateY(-50%);width:18px;height:18px;border-radius:999px;background:#6FBF9A;color:#fff;display:grid;place-items:center;pointer-events:none;animation:cfPop .25s ease both}
#contact .cf-ok svg{width:11px;height:11px}
@keyframes cfPop{from{transform:translateY(-50%) scale(0)}to{transform:translateY(-50%) scale(1)}}

#contact .cf-cols{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
@media (min-width:768px){#contact .cf-cols{grid-template-columns:repeat(2,minmax(0,1fr))}}
#contact .cf-stack{display:flex;flex-direction:column;gap:14px}

#contact .cf-nav{display:flex;gap:12px;margin-top:18px}
#contact .cf-next{flex:1;min-width:0;height:52px}

#contact .cf-alert{display:flex;gap:10px;align-items:flex-start;margin-top:14px;padding:12px 14px;border-radius:12px;background:#FFF1F2;border:1px solid #FECDD3;color:#9F1239;font-size:13px;font-weight:500}

#contact .cf-note{display:flex;justify-content:space-between;gap:10px;align-items:center;margin-bottom:12px;padding:8px 12px;border-radius:10px;background:#EEF7F2;color:#2F8A5D;font-size:12.5px;font-weight:600}
#contact .cf-note button{border:0;background:none;color:#2F8A5D;text-decoration:underline;font-weight:700;font-size:12.5px;cursor:pointer}

#contact .cf-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0;overflow:hidden}

#contact .cf-success{text-align:center;padding:8px 0}
#contact .cf-success-ico{width:76px;height:76px;margin:0 auto 18px;border-radius:999px;display:grid;place-items:center;background:linear-gradient(135deg,#6FBF9A,#A9D9BD);color:#fff;animation:cfBig .5s cubic-bezier(.2,1.4,.4,1) both}
#contact .cf-success-ico svg{width:36px;height:36px}
@keyframes cfBig{from{transform:scale(.3);opacity:0}to{transform:none;opacity:1}}

#contact .cf-success h4{font-size:26px;font-weight:900;color:#161C5B;margin:0}
#contact .cf-success p{color:#64748b;font-size:15px;margin:8px auto 0;max-width:420px;line-height:1.55}

#contact .cf-sum{margin:22px auto 0;max-width:440px;text-align:left;border-radius:16px;background:#F8F7FC;border:1px solid #ECE7F7;padding:6px 16px}
#contact .cf-sum div{display:flex;justify-content:space-between;gap:14px;padding:10px 0;border-bottom:1px solid #ECE7F7;font-size:13.5px}
#contact .cf-sum div:last-child{border-bottom:0}
#contact .cf-sum dt{color:#64748b;flex:none}
#contact .cf-sum dd{margin:0;font-weight:700;color:#161C5B;text-align:right;min-width:0;overflow-wrap:anywhere}

#contact .cf-success-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:24px}
#contact .cf-call{display:inline-flex;align-items:center;gap:8px;height:48px;padding:0 22px;border-radius:12px;background:#161C5B;color:#fff;font-weight:700;font-size:14px;text-decoration:none}
#contact .cf-whatsapp{display:inline-flex;align-items:center;gap:8px;height:48px;padding:0 22px;border-radius:12px;background:#25D366;color:#fff;font-weight:700;font-size:14px;text-decoration:none}
#contact .cf-back{height:48px;padding:0 20px;border-radius:12px;border:1.5px solid #e5e7eb;background:#fff;color:#454B7A;font-weight:700;font-size:14px;cursor:pointer}

@media (prefers-reduced-motion:reduce){#contact .cf-pane,#contact .cf-success-ico,#contact .cf-ok{animation:none}}
`;

/* -------------------------------------------------------
   ICONS AND FIELD COMPONENT
------------------------------------------------------- */

function CfIcon({ name }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true
  };

  const paths = {
    check: [
      p.jsx("path", {
        d: "M5 12.5l4.5 4.5L19 7.5",
        strokeWidth: 3
      }, 0)
    ],
    alert: [
      p.jsx("circle", { cx: 12, cy: 12, r: 9 }, 0),
      p.jsx("path", { d: "M12 8v5M12 16.5v.01" }, 1)
    ]
  };

  return p.jsx("svg", {
    ...common,
    width: "100%",
    height: "100%",
    children: paths[name] || []
  });
}

function Field({ id, label, optional, required, error, children }) {
  return p.jsxs("div", {
    className: "cf-field",
    children: [
      p.jsxs("label", {
        htmlFor: id,
        className: "cf-label",
        children: [
          label,
          required
            ? p.jsx("span", {
                className: "cf-req",
                "aria-hidden": true,
                children: "*"
              })
            : null,
          optional ? p.jsx("em", { children: "optional" }) : null
        ]
      }),
      children,
      error
        ? p.jsx("p", {
            className: "text-destructive text-xs font-medium",
            role: "alert",
            children: error
          })
        : null
    ]
  });
}

/* -------------------------------------------------------
   CONTACT SECTION
------------------------------------------------------- */

function ContactSection() {
  const { toast: e } = Qm();

  const [sending, setSending] = ge.useState(false);
  const [sent, setSent] = ge.useState(null);
  const [plan, setPlan] = ge.useState("");
  const [failed, setFailed] = ge.useState(false);
  const [restored, setRestored] = ge.useState(false);

  const formTop = ge.useRef(null);
  const honeypot = ge.useRef(null);
  const whatsappTab = ge.useRef(null);

  const i = LC({
    resolver: BC(xL),
    mode: "onTouched",
    defaultValues: DEFAULTS
  });

  const v = i.watch();
  const errors = i.formState.errors;
  const touched = i.formState.touchedFields;

  const ok = (name) =>
    !!touched[name] &&
    !errors[name] &&
    !!v[name] &&
    (name !== "phone" || digitsOf(v.phone).length >= 10);

  /* Restore saved draft */
  ge.useEffect(() => {
    const draft = readDraft();

    if (
      draft &&
      draft.values &&
      (
        draft.values.name ||
        draft.values.email ||
        draft.values.message ||
        draft.values.service ||
        draft.values.company
      )
    ) {
      i.reset({ ...DEFAULTS, ...draft.values });
      setPlan(draft.plan || "");
      setRestored(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Save draft while typing */
  ge.useEffect(() => {
    if (sent) return undefined;

    const subscription = i.watch((values) => {
      writeDraft({ values, plan });
    });

    return () => subscription.unsubscribe();
  }, [i, plan, sent]);

  ge.useEffect(() => {
    if (!sent) {
      writeDraft({ values: i.getValues(), plan });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plan]);

  /* Handle pre-selected service / plan */
  ge.useEffect(() => {
    const onPick = (event) => {
      const data = (event && event.detail) || {};

      setSent(null);
      setFailed(false);

      if (data.service) {
        i.setValue("service", data.service, {
          shouldValidate: true,
          shouldDirty: true
        });
      }

      setPlan(data.plan || "");
    };

    window.addEventListener("tt:contact", onPick);

    return () => {
      window.removeEventListener("tt:contact", onPick);
    };
  }, [i]);

  /* Scroll to success message */
  ge.useEffect(() => {
    const element = formTop.current;

    if (
      sent &&
      element &&
      element.getBoundingClientRect().top < 0
    ) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  }, [sent]);

  /* -------------------------------------------------------
     SUBMIT
  ------------------------------------------------------- */

  const submit = async (values) => {
    if (sending) return;

    if (honeypot.current && honeypot.current.value) {
      return;
    }

    const phoneError = phoneProblem(values.phone);

    if (phoneError) {
      i.setError("phone", {
        type: "manual",
        message: phoneError
      });
      return;
    }

    i.clearErrors("phone");

    const payload = {
      name: (values.name || "").trim(),
      email: (values.email || "").trim(),
      phone: values.phone || "",
      company: (values.company || "").trim(),
      service: values.service,
      plan: plan || "",
      message: (values.message || "").trim(),
      page: window.location.href,
      submittedAt: new Date().toISOString()
    };

    const whatsappUrl = waLink(payload);

    setSending(true);
    setFailed(false);

    /*
      Open WhatsApp immediately during the submit action.
      This is done before fetch so the browser is less likely
      to block the new tab as a popup.
    */
    let openedTab = null;

    try {
      openedTab = window.open("about:blank", "_blank");

      if (openedTab) {
        openedTab.opener = null;
        openedTab.location.href = whatsappUrl;
        whatsappTab.current = openedTab;
      }
    } catch (popupError) {
      console.warn("WhatsApp tab could not be opened automatically.", popupError);
    }

    try {
      await sendLead(payload);

      track(plan, values.service);
      clearDraft();

      setSent(payload);
      setRestored(false);

      e({
        title: "Message Submitted",
        description: "Thank you! Your request has been sent."
      });

      i.reset(DEFAULTS);
      setPlan("");

      // If the browser blocked the new tab, provide a direct link
      // on the success screen instead of silently losing WhatsApp.
      if (!openedTab) {
        whatsappTab.current = null;
      }

    } catch (error) {
      console.error("Contact form submission error:", error);

      setFailed(true);

      if (openedTab && !openedTab.closed) {
        openedTab.close();
      }

      e({
        title: "Submission Error",
        description: "Please check your connection and try again."
      });

    } finally {
      setSending(false);
    }
  };

  const onSubmit = (event) => {
    event.preventDefault();

    if (sending) return;

    i.handleSubmit(submit)(event);
  };

  const discardDraft = () => {
    clearDraft();
    i.reset(DEFAULTS);
    setPlan("");
    setRestored(false);
    setFailed(false);
  };

  /* Input helper */
  const input = (name, extra) =>
    p.jsx(rr, {
      id: "cf-" + name,
      ...i.register(name),
      ...extra,
      "aria-invalid": errors[name] ? "true" : "false",
      className:
        `h-12 bg-secondary/50 border-transparent focus:bg-white focus:border-primary/30 transition-all rounded-xl px-4 ${
          errors[name] ? "border-destructive" : ""
        }`
    });

  const tick = (name) =>
    ok(name)
      ? p.jsx("span", {
          className: "cf-ok",
          children: p.jsx(CfIcon, { name: "check" })
        })
      : null;

  /* -------------------------------------------------------
     FORM FIELDS
  ------------------------------------------------------- */

  const serviceBlock = p.jsxs("div", {
    className: "cf-field",
    children: [
      p.jsxs("label", {
        htmlFor: "cf-service",
        className: "cf-label",
        children: [
          "What do you need help with?",
          p.jsx("span", {
            className: "cf-req",
            "aria-hidden": true,
            children: "*"
          })
        ]
      }),

      p.jsxs("select", {
        id: "cf-service",
        ...i.register("service"),
        "aria-invalid": errors.service ? "true" : "false",
        className:
          `w-full h-12 bg-secondary/50 border border-transparent focus:bg-white focus:border-primary/30 transition-all rounded-xl px-4 text-sm text-foreground outline-none cursor-pointer ${
            errors.service ? "border-destructive" : ""
          }`,
        children: [
          p.jsx("option", {
            value: "",
            children: "Select a service"
          }),

          SERVICES.map((service) =>
            p.jsx("option", {
              value: service,
              children: service
            }, service)
          )
        ]
      }),

      errors.service
        ? p.jsx("p", {
            className: "text-destructive text-xs font-medium",
            role: "alert",
            children: errors.service.message
          })
        : null
    ]
  });

  const stepDetails = p.jsxs("div", {
    className: "cf-stack",
    children: [
      serviceBlock,

      /* Name and Email */
      p.jsxs("div", {
        className: "cf-cols",
        children: [
          p.jsx(Field, {
            id: "cf-name",
            label: "Full Name",
            required: true,
            error: errors.name && errors.name.message,
            children: p.jsxs("div", {
              className: "cf-wrap",
              children: [
                input("name", { autoComplete: "name" }),
                tick("name")
              ]
            })
          }),

          p.jsx(Field, {
            id: "cf-email",
            label: "Email Address",
            required: true,
            error: errors.email && errors.email.message,
            children: p.jsxs("div", {
              className: "cf-wrap",
              children: [
                input("email", {
                  type: "email",
                  autoComplete: "email",
                  inputMode: "email"
                }),
                tick("email")
              ]
            })
          })
        ]
      }),

      /* Phone and Company */
      p.jsxs("div", {
        className: "cf-cols",
        children: [
          p.jsx(Field, {
            id: "cf-phone",
            label: "Phone Number",
            optional: true,
            error: errors.phone && errors.phone.message,
            children: p.jsx(XC, {
              defaultCountry: "pk",
              value: v.phone || "",
              onChange: (value) => {
                i.setValue("phone", value, {
                  shouldValidate: true,
                  shouldDirty: true
                });

                if (errors.phone) {
                  i.clearErrors("phone");
                }
              },
              className: "w-full",
              inputClassName:
                "!flex !h-12 !w-full !rounded-xl !border-transparent !bg-secondary/50 !px-4 !py-2 !text-sm !transition-all focus:!bg-white focus:!border-primary/30 !outline-none !text-foreground",
              countrySelectorStyleProps: {
                buttonClassName:
                  "!flex !h-12 !rounded-xl !border-transparent !bg-secondary/50 !px-3 !mr-2 !transition-all hover:!bg-secondary/80"
              }
            })
          }),

          p.jsx(Field, {
            id: "cf-company",
            label: "Company Name",
            optional: true,
            error: errors.company && errors.company.message,
            children: input("company", {
              autoComplete: "organization"
            })
          })
        ]
      }),

      /* Requirements */
      p.jsx(Field, {
        id: "cf-message",
        label: "Your requirements",
        required: true,
        error: errors.message && errors.message.message,
        children: p.jsx(cg, {
          id: "cf-message",
          placeholder: "Tell us about your project or service needs...",
          ...i.register("message"),
          "aria-invalid": errors.message ? "true" : "false",
          style: { minHeight: 110 },
          className:
            `bg-secondary/50 border-transparent focus:bg-white focus:border-primary/30 transition-all rounded-xl p-4 resize-none ${
              errors.message ? "border-destructive" : ""
            }`
        })
      }),

      /* Honeypot */
      p.jsx("div", {
        className: "cf-hp",
        "aria-hidden": true,
        children: p.jsx("input", {
          ref: honeypot,
          type: "text",
          name: "website",
          tabIndex: -1,
          autoComplete: "off"
        })
      })
    ]
  });

  /* -------------------------------------------------------
     SUCCESS SCREEN
  ------------------------------------------------------- */

  const successView = sent
    ? p.jsxs("div", {
        className: "cf-success cf-pane",
        role: "status",
        children: [
          p.jsx("div", {
            className: "cf-success-ico",
            children: p.jsx(CfIcon, { name: "check" })
          }),

          p.jsx("h4", {
            children: "Thank you, " + (sent.name || "").split(" ")[0] + "!"
          }),

          p.jsx("p", {
            children:
              "We received your request. Our team will get back to you within 2 business hours."
          }),

          p.jsxs("dl", {
            className: "cf-sum",
            children: [
              p.jsxs("div", {
                children: [
                  p.jsx("dt", { children: "Service" }),
                  p.jsx("dd", { children: sent.service })
                ]
              }),

              sent.company
                ? p.jsxs("div", {
                    children: [
                      p.jsx("dt", { children: "Company" }),
                      p.jsx("dd", { children: sent.company })
                    ]
                  })
                : null,

              p.jsxs("div", {
                children: [
                  p.jsx("dt", { children: "Reply to" }),
                  p.jsx("dd", { children: sent.email })
                ]
              })
            ]
          }),

          p.jsxs("div", {
            className: "cf-success-actions",
            children: [
              p.jsxs("a", {
                className: "cf-whatsapp",
                href: waLink(sent),
                target: "_blank",
                rel: "noopener noreferrer",
                children: [
                  p.jsx(CfIcon, { name: "check" }),
                  "Open WhatsApp"
                ]
              }),

              p.jsxs("a", {
                className: "cf-call",
                href: "tel:04234551791",
                children: [
                  p.jsx(gr, { size: 16 }),
                  "Call 042-34551791"
                ]
              }),

              p.jsx("button", {
                type: "button",
                className: "cf-back",
                onClick: () => setSent(null),
                children: "Send another request"
              })
            ]
          })
        ]
      })
    : null;

  /* -------------------------------------------------------
     MAIN SECTION
     Left column: heading + contact cards. Right column: form.
  ------------------------------------------------------- */

  return p.jsxs("section", {
    id: "contact",
    className: "scroll-mt-20 bg-white relative overflow-hidden",
    children: [
      p.jsx("style", { children: CF_CSS }),

      p.jsx("div", {
        className: "absolute inset-0 opacity-40",
        style: {
          backgroundImage:
            "radial-gradient(circle at 100% 100%, rgba(139,95,207,0.06) 0%, transparent 50%)"
        }
      }),

      p.jsx("div", {
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
        children: p.jsxs("div", {
          className: "cf-layout",
          children: [
            /* LEFT TOP: Section heading */
            p.jsxs(_e.div, {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "cf-area-head text-left",
              children: [
                p.jsxs("div", {
                  className:
                    "cf-badge inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs",
                  children: [
                    p.jsx("div", {
                      className: "w-8 h-0.5 bg-primary rounded"
                    }),
                    "Get In Touch"
                  ]
                }),

                p.jsxs("h3", {
                  className:
                    "cf-title text-3xl sm:text-5xl xl:text-6xl font-black text-foreground leading-[1.1]",
                  children: [
                    "Ready to Transform ",
                    p.jsx("span", {
                      className: "text-gradient-warm",
                      children: "Your Business?"
                    })
                  ]
                }),

                p.jsx("p", {
                  className: "text-muted-foreground text-base sm:text-lg",
                  children:
                    "Let's discuss how our tailored solutions can accelerate your growth."
                })
              ]
            }),

            /* RIGHT: Form card */
            p.jsx(_e.div, {
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "cf-area-form",
              children: p.jsx("div", {
                ref: formTop,
                className:
                  "cf-card bg-white border border-border/60 rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] relative overflow-hidden",
                style: { scrollMarginTop: 90 },

                children: sent
                  ? successView
                  : p.jsxs("form", {
                      onSubmit,
                      noValidate: true,
                      className: "relative z-10",
                      children: [
                        restored
                          ? p.jsxs("div", {
                              className: "cf-note",
                              children: [
                                p.jsx("span", {
                                  children:
                                    "We saved your draft. Pick up where you left off."
                                }),
                                p.jsx("button", {
                                  type: "button",
                                  onClick: discardDraft,
                                  children: "Start over"
                                })
                              ]
                            })
                          : null,

                        plan
                          ? p.jsxs("div", {
                              className: "cf-note",
                              children: [
                                p.jsx("span", {
                                  children: "Selected: " + plan
                                }),
                                p.jsx("button", {
                                  type: "button",
                                  "aria-label": "Remove selected plan",
                                  onClick: () => setPlan(""),
                                  children: "×"
                                })
                              ]
                            })
                          : null,

                        p.jsxs("div", {
                          className: "cf-head",
                          children: [
                            p.jsx("h4", {
                              children: "Send a Message"
                            }),
                            p.jsx("p", {
                              children:
                                "Choose a service and tell us what you need. We'll reply within 2 business hours."
                            })
                          ]
                        }),

                        stepDetails,

                        failed
                          ? p.jsxs("div", {
                              className: "cf-alert",
                              role: "alert",
                              children: [
                                p.jsx("span", {
                                  style: {
                                    width: 18,
                                    height: 18,
                                    flex: "none"
                                  },
                                  children: p.jsx(CfIcon, {
                                    name: "alert"
                                  })
                                }),
                                p.jsx("span", {
                                  children:
                                    "Sorry, we couldn't send your message. Please check your connection and try again, or call us on 042-34551791."
                                })
                              ]
                            })
                          : null,

                        p.jsx("div", {
                          className: "cf-nav",
                          children: p.jsx(Qt, {
                            type: "submit",
                            className:
                              "cf-next text-base font-bold rounded-xl btn-shine text-white border-0 shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all",
                            disabled: sending,
                            children: sending
                              ? p.jsxs(p.Fragment, {
                                  children: [
                                    p.jsx(dS, {
                                      className: "mr-2 h-5 w-5 animate-spin"
                                    }),
                                    " Sending..."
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
                          })
                        }),

                        p.jsxs("div", {
                          className:
                            "flex items-center justify-center gap-2 text-muted-foreground text-xs",
                          style: { marginTop: 12 },
                          children: [
                            p.jsx(ip, { size: 12 }),
                            p.jsx("span", {
                              children:
                                "We typically respond within 2 business hours"
                            })
                          ]
                        })
                      ]
                    })
              })
            }),

            /* LEFT BOTTOM: Contact cards, stacked */
            p.jsx("div", {
              className: "cf-area-cards cf-cards",
              children: bL.map((item, index) =>
                p.jsxs("a", {
                  href: item.link,
                  target: item.link.startsWith("http") ? "_blank" : undefined,
                  rel: "noopener noreferrer",
                  className:
                    "group flex items-start bg-white border border-border/60 rounded-2xl hover:-translate-y-1 hover:shadow-md transition-all duration-300 relative overflow-hidden",
                  children: [
                    p.jsx("div", {
                      className:
                        `absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`
                    }),

                    p.jsx("div", {
                      className:
                        `w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white flex-shrink-0 shadow-md`,
                      children: p.jsx(item.icon, { size: 20 })
                    }),

                    p.jsxs("div", {
                      className: "min-w-0",
                      children: [
                        p.jsx("h4", {
                          className: "font-bold text-foreground mb-0.5",
                          children: item.title
                        }),
                        p.jsx("p", {
                          className:
                            "text-muted-foreground text-sm leading-relaxed",
                          style: { overflowWrap: "anywhere" },
                          children: item.value
                        }),
                        p.jsx("p", {
                          className: "text-primary text-xs font-semibold mt-1",
                          children: item.sub
                        })
                      ]
                    })
                  ]
                }, index)
              )
            })
          ]
        })
      })
    ]
  });
}

export { ContactSection };