// sections/Hero.js

import { Qt } from "../components/ui.js";
import {
  A, Ni, _e, jM, nm, p, pr, sp, vi, yr
} from "../lib/vendor.js";

// ---- Responsive layout (plain CSS, independent of the Tailwind build) ----------
// Main grid : 1 column on phones/tablets, 2 columns from 1024px.
// Fun facts : always 4 in one row. Each card is a container, so it switches from
//             "icon on top" to "icon on the left" by its own width, not the screen's.
// Video     : 3D deck slider (front card flies forward, others wait behind) with floating widgets.
const HERO_CSS = `
#home .tt-hero-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:32px;align-items:center}
@media (min-width:1024px){#home .tt-hero-grid{grid-template-columns:minmax(0,6fr) minmax(0,6fr);gap:40px}}

#home .tt-h1{text-align:left;font-size:clamp(30px,8.5vw,44px);line-height:1.15}
@media (min-width:1024px){#home .tt-h1{font-size:clamp(40px,4.3vw,56px)}}

#home .tt-left{display:flex;flex-direction:column;gap:10px}
@media (min-width:640px){#home .tt-left{gap:14px}}
#home .tt-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;width:100%;padding-top:4px}
@media (min-width:640px){#home .tt-stats{gap:12px;padding-top:8px}}
#home .tt-stat-wrap{container-type:inline-size;min-width:0}
#home .tt-stat{height:100%;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:10px 4px;text-align:center}
#home .tt-stat-ico{width:28px;height:28px;flex:none;border-radius:9px;display:flex;align-items:center;justify-content:center}
#home .tt-stat-body{min-width:0;width:100%}
#home .tt-stat-num{display:flex;align-items:baseline;justify-content:center;font-size:15px;line-height:1.1;font-weight:900;white-space:nowrap;font-variant-numeric:tabular-nums}
#home .tt-stat-lbl{margin-top:3px;font-size:10px;line-height:1.2;font-weight:500;overflow-wrap:anywhere}
@container (min-width:150px){
  #home .tt-stat{flex-direction:row;justify-content:flex-start;gap:10px;padding:10px 12px;text-align:left}
  #home .tt-stat-ico{width:36px;height:36px;border-radius:10px}
  #home .tt-stat-body{width:auto;flex:1}
  #home .tt-stat-num{justify-content:flex-start;font-size:20px}
}

/* ---------- 3D deck slider (right column) ---------- */
#home .tt-vs{position:relative;width:100%;max-width:860px;margin:0 auto}
#home .tt-vs-stage{position:relative;width:100%;aspect-ratio:16/11;min-height:240px}
#home .tt-vs-ring{position:absolute;left:50%;top:50%;border-radius:50%;pointer-events:none;transform:translate(-50%,-44%) rotateX(68deg)}
#home .tt-vs-ring-a{width:92%;height:92%;border:2px dashed rgba(165,140,255,.35)}
#home .tt-vs-ring-b{width:64%;height:64%;border:2px solid rgba(255,255,255,.25);background:rgba(139,95,207,.12)}
#home .tt-vs-halo{position:absolute;left:50%;top:50%;width:80%;height:80%;transform:translate(-50%,-50%);pointer-events:none;
  background:radial-gradient(circle,rgba(139,95,207,.35),transparent 65%)}
#home .tt-vs-shadow{position:absolute;left:50%;bottom:7%;width:56%;height:28px;transform:translateX(-50%);border-radius:999px;background:rgba(0,0,0,.55);filter:blur(18px);pointer-events:none}
#home .tt-vs-3d{position:absolute;inset:0;perspective:1500px;touch-action:pan-y;user-select:none;-webkit-user-select:none;outline:none;border-radius:28px}
#home .tt-vs-3d:focus-visible{box-shadow:0 0 0 3px rgba(165,140,255,.7)}
#home .tt-vcard{position:absolute;left:50%;top:50%;aspect-ratio:16/9;width:min(88%,640px);overflow:hidden;border-radius:26px;border:3px solid #fff;background:#05070f}
#home .tt-vcard.is-side{cursor:pointer}
#home .tt-vcard-media{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}
#home .tt-vcard-cap{position:absolute;left:12px;right:12px;bottom:16px;padding:10px 14px 12px;border-radius:16px;pointer-events:none;
  background:linear-gradient(135deg,rgba(15,23,42,.55),rgba(15,23,42,.72) 55%,rgba(15,23,42,.85));
  border:1px solid rgba(255,255,255,.4);
  box-shadow:0 10px 30px -12px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.45)}
#home .tt-vcard-cap b{display:block;color:#fff;font-size:15px;line-height:1.2;font-weight:800;text-shadow:0 1px 8px rgba(0,0,0,.5)}
#home .tt-vcard-cap span{display:block;margin-top:2px;color:rgba(255,255,255,.85);font-size:12px;font-weight:600}
@media (min-width:640px){#home .tt-vcard-cap{left:16px;right:16px;bottom:20px;padding:12px 16px 14px}#home .tt-vcard-cap b{font-size:19px}#home .tt-vcard-cap span{font-size:13px}}
#home .tt-vcard-bar{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(255,255,255,.25)}
#home .tt-vcard-bar span{display:block;height:100%;width:0;background:linear-gradient(90deg,#6366f1,#a78bfa)}

/* floating widgets */
#home .tt-vs-widgets{position:absolute;inset:0;z-index:20;pointer-events:none}
#home .tt-w{position:absolute;animation:ttPop .55s cubic-bezier(.22,.8,.2,1) both}
#home .tt-w>div{padding:8px 12px;border-radius:14px;font-size:12px;font-weight:800;white-space:nowrap;
  box-shadow:0 18px 28px -14px rgba(0,0,0,.7);animation:ttFloat 6s ease-in-out infinite}
@media (min-width:640px){#home .tt-w>div{padding:10px 14px;font-size:13px}}
#home .tt-w-0{right:-1%;top:3%}
#home .tt-w-1{left:-1%;top:41%}
#home .tt-w-2{right:1%;bottom:9%}
@media (min-width:640px){#home .tt-w-0{right:1%}#home .tt-w-1{left:0}#home .tt-w-2{right:3%}}
#home .tt-tone-lemon{background:#fde7a8;color:#3b2a00}
#home .tt-tone-aqua{background:#a7f3e6;color:#04302b}
#home .tt-tone-white{background:#fff;color:#1e1b4b}
#home .tt-tone-chili{background:#ef4444;color:#fff}
@keyframes ttPop{0%{opacity:0;transform:translateY(10px) scale(.92)}100%{opacity:1;transform:none}}
@keyframes ttFloat{50%{transform:translateY(-6px)}}
@media (prefers-reduced-motion:reduce){#home .tt-w,#home .tt-w>div{animation:none}}
#home .tt-vs-note{position:absolute;left:1%;top:-1%;z-index:20;font-size:11px;font-weight:700;letter-spacing:.04em;color:#94a3b8}

/* controls */
#home .tt-vs-nav{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:12px}
#home .tt-vs-btn{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;color:#fff;cursor:pointer;
  background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.35);transition:background .25s}
#home .tt-vs-btn:hover{background:rgba(99,102,241,.7)}
#home .tt-vs-btn:focus-visible,#home .tt-vs-dot:focus-visible{outline:2px solid #a78bfa;outline-offset:2px}
#home .tt-vs-dots{display:flex;align-items:center;gap:8px}
#home .tt-vs-dot{height:10px;width:10px;border-radius:999px;border:0;padding:0;cursor:pointer;background:rgba(255,255,255,.3);transition:width .5s,background .5s}
#home .tt-vs-dot:hover{background:rgba(255,255,255,.55)}
#home .tt-vs-dot.on{width:28px;background:linear-gradient(90deg,#6366f1,#a78bfa)}
`;

// Statistics
const yV = [
  { label: "Customers Served", target: 5000, suffix: "+", icon: yr },
  { label: "Years Experience", target: 4, suffix: "+", icon: vi },
  { label: "Satisfaction Rate", target: 99, suffix: "%", icon: pr },
  { label: "Support", target: 24, suffix: "/7", icon: jM }
];

// Video slides
// Videos live in /videos/ (960x540 H.264, no audio, ~0.4-0.8 MB each) with a .webp poster so the card paints instantly.
// "poster" is optional. Each slide has 3 floating widgets.
// tone: "lemon" | "aqua" | "white" | "chili"
const VIDEO_SLIDES = [
  {
    src: "videos/hero-call-center.mp4",
    poster: "videos/hero-call-center.webp",
    title: "Call Center Operations",
    tag: "Inbound & Outbound",
    widgets: [
      { text: "Agent 07 is on a call", tone: "aqua" },
      { text: "Customer waiting 30 sec in queue", tone: "lemon" },
      { text: "All 24 seats online", tone: "white" }
    ]
  },
  {
    src: "videos/hero-pos.mp4",
    poster: "videos/hero-pos.webp",
    title: "POS & Barcode Solutions",
    tag: "Retail Technology",
    widgets: [
      { text: "Order #214 paid", tone: "aqua" },
      { text: "Stock low: 12 items left", tone: "lemon" },
      { text: "Barcode scanned in 0.3s", tone: "white" }
    ]
  },
  {
    src: "videos/hero-dispatch.mp4",
    poster: "videos/hero-dispatch.webp",
    title: "Business Communication",
    tag: "Live Dispatch",
    widgets: [
      { text: "Route Management", tone: "aqua" },
      { text: "24/7 Operations", tone: "white" },
      { text: "Fleet Tracking", tone: "chili" }
    ]
  },
  {
    src: "videos/hero-booking.mp4",
    poster: "videos/hero-booking.webp",
    title: "Order Taking & Booking",
    tag: "Always Online",
    widgets: [
      { text: "Ticket #482 resolved", tone: "aqua" },
      { text: "Live chat: new message", tone: "lemon" },
      { text: "Average reply: 38 sec", tone: "white" }
    ]
  }
];

const FALLBACK_MS = 12000; // skip a slide only if its video has not started after this long
const SWIPE_PX = 50;

// Small inline icons (no dependency on the vendor icon bundle)
function Ico({ d, size = 18, fill = "none" }) {
  return p.jsx("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: fill,
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    children: p.jsx("path", { d: d })
  });
}

const ICON_PLAY = "M7 4.5v15l13-7.5z";
const ICON_PAUSE = "M8 5v14M16 5v14";
const ICON_PREV = "M15 18l-6-6 6-6";
const ICON_NEXT = "M9 6l6 6-6 6";
const ICON_MUTED = "M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6";
const ICON_SOUND = "M11 5L6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 010 7M19 5a10 10 0 010 14";

// Deck layout: cards wait behind the front card (trailing to the right),
// the front card flies forward and fades, the next one rises from the back.
function pose(d, exiting) {
  const base = "translate(-50%,-50%)";
  if (exiting)
    return { transform: `${base} translateX(-18%) translateZ(260px) rotateY(8deg) scale(1.04)`, blur: 5, opacity: 0, z: 12 };
  if (d === 0) return { transform: `${base} translateZ(0) scale(1)`, blur: 0, opacity: 1, z: 10 };
  if (d === 1) return { transform: `${base} translateX(28%) translateZ(-170px) rotateY(-10deg)`, blur: 2.5, opacity: 0.85, z: 9 };
  if (d === 2) return { transform: `${base} translateX(38%) translateZ(-340px) rotateY(-16deg)`, blur: 5, opacity: 0.45, z: 8 };
  return { transform: `${base} translateX(46%) translateZ(-520px) rotateY(-20deg)`, blur: 7, opacity: 0, z: 7 };
}

// 3D deck video slider
function VideoCoverflow() {
  const slides = VIDEO_SLIDES;
  const N = slides.length;

  const [active, setActive] = A.useState(0);
  const [playing, setPlaying] = A.useState(true);
  const [armed, setArmed] = A.useState(false); // videos download only when the slider is near the screen
  const [inView, setInView] = A.useState(true); // paused while off screen
  const [lite, setLite] = A.useState(false); // phones / slow networks: only the front video downloads

  const rootRef = A.useRef(null);
  const videos = A.useRef([]);
  const bars = A.useRef([]);
  const startX = A.useRef(null);
  const dragged = A.useRef(false);
  const started = A.useRef(false); // did the front video actually start playing?

  const go = A.useCallback((i) => setActive(((i % N) + N) % N), [N]);
  const next = A.useCallback(() => setActive((a) => (a + 1) % N), [N]);
  const prev = A.useCallback(() => setActive((a) => (a - 1 + N) % N), [N]);

  // Reduced motion / data saver: start paused. Phones: lite mode.
  A.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const conn = navigator.connection;
    const slow = !!conn && (!!conn.saveData || /^(slow-2g|2g|3g)$/.test(conn.effectiveType || ""));
    if (mq.matches || slow) setPlaying(false);
    setLite(window.matchMedia("(max-width: 767px)").matches || slow);
  }, []);

  // Start loading when near the viewport, pause when far away
  A.useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setArmed(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting);
        if (e.isIntersecting) setArmed(true);
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Rewind everything when the active slide changes
  A.useEffect(() => {
    started.current = false;
    videos.current.forEach((v) => {
      if (v) v.currentTime = 0;
    });
    bars.current.forEach((b) => {
      if (b) b.style.width = "0%";
    });
  }, [active]);

  // Only the front card plays
  A.useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === active && playing && inView && armed) {
        const r = v.play();
        if (r && r.catch) r.catch(() => {});
      } else v.pause();
    });
  }, [active, playing, inView, armed]);

  // Safety net: only skip a slide whose video never started (broken file / blocked).
  // A video that is playing is never cut short; it moves on by itself when it ends.
  A.useEffect(() => {
    if (!playing || !inView) return;
    const id = window.setTimeout(() => {
      if (!started.current) next();
    }, FALLBACK_MS);
    return () => window.clearTimeout(id);
  }, [active, playing, inView, next]);

  const onPointerDown = (e) => {
    startX.current = e.clientX;
    dragged.current = false;
  };
  const onPointerUp = (e) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > SWIPE_PX) {
      dragged.current = true;
      dx < 0 ? next() : prev();
    }
  };
  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  const current = slides[active];

  return p.jsxs("div", {
    ref: rootRef,
    className: "tt-vs",

    children: [
      p.jsxs("div", {
        className: "tt-vs-stage",
        role: "region",
        "aria-roledescription": "carousel",
        "aria-label": "Company videos",

        children: [
          // Floor rings
          p.jsx("div", { className: "tt-vs-ring tt-vs-ring-a", "aria-hidden": true }),
          p.jsx("div", { className: "tt-vs-ring tt-vs-ring-b", "aria-hidden": true }),
          p.jsx("div", { className: "tt-vs-halo", "aria-hidden": true }),
          p.jsx("div", { className: "tt-vs-shadow", "aria-hidden": true }),

          // 3D stage
          p.jsx("div", {
            className: "tt-vs-3d",
            tabIndex: 0,
            onKeyDown: onKeyDown,
            onPointerDown: onPointerDown,
            onPointerUp: onPointerUp,
            onPointerCancel: () => (startX.current = null),

            children: slides.map((s, i) => {
              const d = (i - active + N) % N; // 0 = front, 1..2 = waiting, N-1 = just left
              const front = d === 0;
              const exiting = d === N - 1;
              const ps = pose(d, exiting);
              const isNext = d === 1;
              const near = front || isNext || (!lite && exiting);

              return p.jsxs(
                "div",
                {
                  className: "tt-vcard" + (front ? "" : " is-side"),
                  role: front ? "group" : "button",
                  tabIndex: front ? -1 : 0,
                  "aria-label": front ? `${s.title}, slide ${i + 1} of ${N}` : `Show ${s.title}`,
                  "aria-hidden": exiting || d > 2 ? true : undefined,
                  "aria-current": front || undefined,
                  onClick: () => {
                    if (!front && !dragged.current) go(i);
                  },
                  onKeyDown: (e) => {
                    if (!front && (e.key === "Enter" || e.key === " ")) {
                      e.preventDefault();
                      go(i);
                    }
                  },
                  style: {
                    transform: ps.transform,
                    filter: lite ? "none" : `blur(${ps.blur}px)`,
                    opacity: ps.opacity,
                    zIndex: ps.z,
                    boxShadow: front
                      ? "0 40px 50px -26px rgba(0,0,0,.8), 0 0 40px rgba(139,95,207,.25)"
                      : "0 24px 36px -22px rgba(0,0,0,.7)",
                    transition:
                      "transform .9s cubic-bezier(.22,.8,.2,1), filter .9s ease, opacity .7s ease",
                    pointerEvents: d > 1 ? "none" : "auto"
                  },

                  children: [
                    p.jsx("video", {
                      ref: (el) => {
                        videos.current[i] = el;
                      },
                      className: "tt-vcard-media",
                      src: armed && near ? encodeURI(`/${s.src}`) + "#t=0.1" : undefined, // #t=0.1 shows the first frame while loading
                      poster: s.poster ? `/${s.poster}` : undefined,
                      muted: true,
                      playsInline: true,
                      preload: playing && (front || (isNext && !lite)) ? "auto" : near ? "metadata" : "none",
                      disablePictureInPicture: true,
                      "aria-hidden": "true",
                      draggable: false,
                      onPlaying: () => {
                        if (front) started.current = true;
                      },
                      onCanPlay: (e) => {
                        if (front && playing && inView) {
                          const r = e.currentTarget.play();
                          if (r && r.catch) r.catch(() => {});
                        }
                      },
                      onEnded: () => {
                        if (front && playing) next();
                      },
                      onTimeUpdate: (e) => {
                        const v = e.currentTarget;
                        const b = bars.current[i];
                        if (b && v.duration) b.style.width = `${(v.currentTime / v.duration) * 100}%`;
                      }
                    }),

                    // Glass caption
                    p.jsxs("div", {
                      className: "tt-vcard-cap",
                      children: [p.jsx("b", { children: s.title }), p.jsx("span", { children: s.tag })]
                    }),

                    p.jsx("div", {
                      className: "tt-vcard-bar",
                      "aria-hidden": true,
                      children: p.jsx("span", {
                        ref: (el) => {
                          bars.current[i] = el;
                        }
                      })
                    })
                  ]
                },
                s.src
              );
            })
          }),

          // Floating widgets: they change with the front slide
          p.jsx("div", {
            className: "tt-vs-widgets",
            "aria-hidden": true,
            children: current.widgets.map((w, k) =>
              p.jsx(
                "div",
                {
                  className: `tt-w tt-w-${k}`,
                  style: { animationDelay: `${k * 90}ms` },
                  children: p.jsx("div", {
                    className: `tt-tone-${w.tone}`,
                    style: { animationDelay: `${[0, -3, -5][k]}s` },
                    children: w.text
                  })
                },
                `${active}-${k}`
              )
            )
          }),

          p.jsx("span", { className: "tt-vs-note", children: "Illustrative footage" })
        ]
      }),

      // Controls
      p.jsxs("div", {
        className: "tt-vs-nav",

        children: [
          p.jsx("button", {
            type: "button",
            className: "tt-vs-btn",
            "aria-label": "Previous slide",
            onClick: prev,
            children: p.jsx(Ico, { d: ICON_PREV, size: 18 })
          }),

          p.jsx("div", {
            className: "tt-vs-dots",
            role: "group",
            "aria-label": "Choose slide",
            children: slides.map((s, i) =>
              p.jsx(
                "button",
                {
                  type: "button",
                  className: "tt-vs-dot" + (i === active ? " on" : ""),
                  "aria-label": `Go to ${s.title}`,
                  "aria-current": i === active || undefined,
                  onClick: () => go(i)
                },
                s.src
              )
            )
          }),

          p.jsx("button", {
            type: "button",
            className: "tt-vs-btn",
            "aria-label": "Next slide",
            onClick: next,
            children: p.jsx(Ico, { d: ICON_NEXT, size: 18 })
          }),

          p.jsx("button", {
            type: "button",
            className: "tt-vs-btn",
            style: { marginLeft: 4 },
            "aria-label": playing ? "Pause carousel" : "Play carousel",
            onClick: () => setPlaying((v) => !v),
            children: p.jsx(Ico, {
              d: playing ? ICON_PAUSE : ICON_PLAY,
              size: 16,
              fill: playing ? "none" : "currentColor"
            })
          })
        ]
      })
    ]
  });
}

// Counter Animation
function xV(e, t = 1800, s = false) {
  const [i, r] = A.useState(0);

  A.useEffect(() => {
    if (!s) {
      r(0);
      return;
    }

    let startTime = null;
    let frameId;

    const animate = (timestamp) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const progress = Math.min((timestamp - startTime) / t, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      r(Math.floor(easedProgress * e));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
      }
    };
  }, [s, e, t]);

  return i;
}

// Statistics Card
function bV({ stat: e, delay: t, animate: s }) {
  const i = xV(e.target, 1800, s);
  const IconComp = e.icon;

  return p.jsx("div", {
    className: "tt-stat-wrap",

    children: p.jsxs(_e.div, {
      initial: { opacity: 0, y: 20 },
      animate: s ? { opacity: 1, y: 0 } : {},
      transition: { delay: t, duration: 0.5 },

      className:
        "tt-stat glass-panel rounded-xl border border-indigo-500/20 bg-slate-900/90 shadow-lg hover:border-indigo-500/40 transition-all duration-300",

      children: [
        IconComp
          ? p.jsx("div", {
              className: "tt-stat-ico bg-indigo-500/20 text-indigo-300",
              children: p.jsx(IconComp, { size: 16 })
            })
          : null,

        p.jsxs("div", {
          className: "tt-stat-body",

          children: [
            // Counter Number
            p.jsxs("div", {
              className: "tt-stat-num text-white",

              children: [
                s ? i.toLocaleString() : 0,

                p.jsx("span", {
                  className: "text-indigo-400",
                  style: { marginLeft: 2 },
                  children: e.suffix
                })
              ]
            }),

            // Counter Label
            p.jsx("div", {
              className: "tt-stat-lbl text-slate-300",
              children: e.label
            })
          ]
        })
      ]
    })
  });
}

// Main Hero Component
function Hero() {
  const scrollToSection = (selector) => {
    document.querySelector(selector)?.scrollIntoView({
      behavior: "smooth"
    });
  };

  const [, navigate] = Ni();

  const statsRef = A.useRef(null);
  const [statsVisible, setStatsVisible] = A.useState(false);

  // Stats visibility observer
  A.useEffect(() => {
    const element = statsRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return p.jsxs("section", {
    id: "home",

    className:
      "relative min-h-screen flex items-center justify-center pt-24 sm:pt-28 pb-20 sm:pb-28 overflow-hidden hero-bg tt-light bg-slate-950",

    children: [
      p.jsx("style", { children: HERO_CSS }),

      // Dark Overlay
      p.jsx("div", {
        className: "absolute inset-0 bg-slate-950/85 z-[1]"
      }),

      // Animated Grid
      p.jsx("div", {
        className: "absolute inset-0 animate-grid z-[2] opacity-30",

        style: {
          backgroundImage:
            "linear-gradient(rgba(139,95,207,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(139,95,207,0.15) 1px, transparent 1px)",
          backgroundSize: "60px 60px"
        }
      }),

      // Background Blobs
      p.jsx("div", {
        className:
          "absolute top-1/4 left-1/4 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full opacity-20 animate-blob z-[2]",

        style: {
          background:
            "radial-gradient(circle, #8b5fcf 0%, transparent 70%)"
        }
      }),

      p.jsx("div", {
        className:
          "absolute bottom-1/4 right-1/4 w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] rounded-full opacity-15 animate-blob animation-delay-2000 z-[2]",

        style: {
          background:
            "radial-gradient(circle, #9d77d6 0%, transparent 70%)"
        }
      }),

      // Main Content
      p.jsx("div", {
        className:
          "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full",

        children: p.jsxs("div", {
          className: "tt-hero-grid",

          children: [
            // LEFT COLUMN
            p.jsxs(_e.div, {
              initial: { opacity: 0, x: -30 },
              animate: { opacity: 1, x: 0 },

              transition: {
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1]
              },

              className: "tt-left w-full min-w-0 text-left",

              children: [
                // Top Tag
                p.jsxs("div", {
                  className:
                    "flex items-center justify-start gap-2 px-3 sm:px-4 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/15 text-indigo-300 text-[10px] sm:text-xs font-semibold backdrop-blur-md shadow-md w-fit",

                  children: [
                    p.jsxs("span", {
                      className: "relative flex h-2 w-2",

                      children: [
                        p.jsx("span", {
                          className:
                            "animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"
                        }),

                        p.jsx("span", {
                          className:
                            "relative inline-flex rounded-full h-2 w-2 bg-indigo-400"
                        })
                      ]
                    }),

                    "GLOBAL BPO & CUSTOM IT SOLUTIONS"
                  ]
                }),

                // Heading
                p.jsxs(_e.h1, {
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },

                  transition: {
                    delay: 0.3,
                    duration: 0.8
                  },

                  className: "tt-h1 font-black tracking-tight text-white",

                  children: [
                    "Empowering Business with",
                    " ",

                    p.jsx("span", {
                      className: "text-gradient",
                      children: "Smart Solutions"
                    })
                  ]
                }),

                // Description
                p.jsx(_e.p, {
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },

                  transition: {
                    delay: 0.4,
                    duration: 0.7
                  },

                  className:
                    "text-sm sm:text-base md:text-lg text-slate-300 max-w-xl leading-relaxed text-left",

                  children:
                    "Elevate your operations with world-class call center services and bespoke technology integrations. We build the engine that drives your growth."
                }),

                // Buttons
                p.jsxs(_e.div, {
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },

                  transition: {
                    delay: 0.5,
                    duration: 0.6
                  },

                  className:
                    "flex flex-row flex-wrap items-center justify-start gap-3 sm:gap-4",

                  children: [
                    // Explore Services
                    p.jsxs(Qt, {
                      size: "lg",

                      className:
                        "w-auto h-12 sm:h-13 px-4 sm:px-8 rounded-xl font-bold text-sm sm:text-base btn-shine text-white shadow-[0_8px_30px_rgba(139,95,207,0.4)] hover:-translate-y-0.5 transition-all duration-300 border-0 bg-indigo-600 hover:bg-indigo-500",

                      onClick: () => scrollToSection("#services"),

                      children: [
                        "Explore Services ",

                        p.jsx(sp, {
                          className: "ml-1.5 sm:ml-2 h-4 w-4 sm:h-5 sm:w-5"
                        })
                      ]
                    }),

                    // Get Free Quote
                    p.jsxs(Qt, {
                      variant: "outline",
                      size: "lg",

                      className:
                        "w-auto h-12 sm:h-13 px-4 sm:px-8 rounded-xl font-bold text-sm sm:text-base bg-white/5 backdrop-blur border border-white/15 text-white hover:bg-white/10 hover:border-white/25 hover:-translate-y-0.5 transition-all duration-300",

                      onClick: () => navigate("/contact"),

                      children: [
                        "Get Free Quote ",

                        p.jsx(nm, {
                          className: "ml-1.5 sm:ml-2 h-4 w-4 sm:h-5 sm:w-5 text-indigo-400"
                        })
                      ]
                    })
                  ]
                }),

                // Certificate Logos
                p.jsxs(_e.div, {
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },

                  transition: {
                    delay: 0.6,
                    duration: 0.5
                  },

                  className:
                    "flex flex-wrap items-center justify-start gap-3 sm:gap-4",

                  children: [
                    p.jsxs("div", {
                      className:
                        "flex items-center gap-2 text-blue-300 text-[10px] sm:text-xs font-medium",

                      children: [
                        "Registered By:",

                        p.jsx("img", {
                          src: "/images/PSEB-logo.png",
                          alt: "PSEB Logo",

                          className:
                            "w-10 h-10 sm:w-12 sm:h-12 object-contain"
                        })
                      ]
                    }),

                    p.jsx("div", {
                      className: "flex items-center justify-start",

                      children: p.jsx("img", {
                        src:
                          "/images/tech-destination-pakistan-pseb-logo-png_seeklogo-610934.png",

                        alt: "Tech Destination Pakistan Logo",

                        className:
                          "w-11 h-11 sm:w-14 sm:h-14 object-contain"
                      })
                    }),

                    p.jsx("div", {
                      className: "flex items-center justify-start",

                      children: p.jsx("img", {
                        src: "/images/fbr-logo-1.webp",
                        alt: "FBR Logo",

                        className:
                          "w-11 h-11 sm:w-14 sm:h-14 object-contain"
                      })
                    }),
                    p.jsx("div", {
                      className: "flex items-center justify-start",

                      children: p.jsx("img", {
                        src: "/images/R.webp",
                        alt: "secp Logo",

                        className:
                          "w-11 h-11 sm:w-14 sm:h-14 object-contain"
                      })
                    })
                  ]
                }),

                // Statistics: always 4 in one row (mobile + desktop)
                p.jsx("div", {
                  ref: statsRef,

                  className: "tt-stats",

                  children: yV.map((stat, index) =>
                    p.jsx(
                      bV,
                      {
                        stat: stat,
                        delay: 0.1 + index * 0.1,
                        animate: statsVisible
                      },
                      index
                    )
                  )
                })
              ]
            }),

            // RIGHT COLUMN: 3D deck video slider
            p.jsx(_e.div, {
              initial: { opacity: 0, x: 30 },
              animate: { opacity: 1, x: 0 },

              transition: {
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1]
              },

              className: "w-full min-w-0 relative",

              children: p.jsx(VideoCoverflow, {})
            })
          ]
        })
      }),

      // Bottom Gradient
      p.jsx("div", {
        className:
          "absolute bottom-0 left-0 right-0 h-20 sm:h-32 bg-gradient-to-t from-slate-950 to-transparent z-[2] pointer-events-none"
      })
    ]
  });
}

export { Hero };