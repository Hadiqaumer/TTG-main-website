// sections/PartnersMarquee.js
import { _e, p } from "../lib/vendor.js";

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
  { name: "Etisalat", image: "etisalat.svg" },
  { name: "Oraya Properties", image: "oraya.webp" },
  { name: "MLR", image: "mlr.webp" },
  { name: "Aldar", image: "aldar.png" },
  { name: "Atomic Properties", image: "atomicproperties.png" },
];

function PartnersMarquee() {
  return p.jsxs("section", {
    className: "py-4 relative overflow-hidden tt-light",
    style: {
      background: "linear-gradient(135deg, #dff3e9 0%, #e8e0f7 55%, #fdebe3 100%)",
    },
    children: [
      // Inline styles for smooth continuous marquee animation & shine effect
      p.jsx("style", {
        children: `
                  #marquee-logo-img img{
    max-width: 100px;
    height: 45px;
    object-fit:contain;
}
  @keyframes marquee {
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(-50%, 0, 0);
  }
}

.animate-marquee {
  display: flex;
  width: max-content;
  animation: marquee 25s linear infinite;
  will-change: transform;
}

.animate-marquee:hover {
  animation-play-state: paused;
}
        `,
      }),

      // Shiny animated background overlay matching Instagram post colors
      p.jsx("div", {
        className: "absolute inset-0 shiny-bg pointer-events-none",
        style: {
          background: "white",
        },
      }),

    //   // Section Title
    //   p.jsxs("div", {
    //     className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-10 text-center",
    //     children: [
    //       p.jsx("div", {
    //         className: "inline-flex items-center gap-2 text-indigo-600 font-bold uppercase tracking-widest text-xs mb-2",
    //         children: "Trusted Partners & Clients",
    //       }),
    //       p.jsx("h3", {
    //         className: "text-3xl md:text-4xl font-black text-slate-800",
    //         children: "Empowering Global Leaders",
    //       }),
    //     ],
    //   }),

      // Infinite Marquee Track
      p.jsx("div", {
        className: "relative w-full overflow-hidden flex py-2",
        children: p.jsx("div", {
          className: "animate-marquee flex gap-5 items-center",
          children: [...O1, ...O1, ...O1].map((e, t) =>
            p.jsx(
  "div",
  {
    className:
      "w-[130px] h-[75px] bg-white/70 backdrop-blur-md hover:bg-white/95 border border-white/60 hover:border-indigo-400/60 rounded-2xl flex items-center justify-center px-3 py-2 transition-all duration-300 shadow-sm hover:shadow-md group flex-shrink-0 cursor-default overflow-hidden",
    title: e.name,
    id: "marquee-logo-img",
    children: p.jsx("img", {
      src: `/images/${e.image}`,
      alt: e.name,
      
      className:
        "max-w-[95px] max-h-[45px] w-auto h-auto object-contain opacity-75 group-hover:opacity-100 transition-opacity duration-300 filter drop-shadow-sm",
      loading: "lazy",
      width: "95",
      height: "45",
    }),
  },
              `${e.name}-${t}`
            )
          ),
        }),
      }),
    ],
  });
}

export { PartnersMarquee };