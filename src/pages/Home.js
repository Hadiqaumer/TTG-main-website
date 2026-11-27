// pages/Home.js
import { SEO } from "../components/SEO.js";
import { Navbar } from "../layout/Navbar.js";
import { A, P6, _e, k6, p } from "../lib/vendor.js";
import { FAQSection } from "../sections/FAQSection.js";
import { Hero } from "../sections/Hero.js";
import { PartnersMarquee } from "../sections/PartnersMarquee.js";

// Everything below the hero lives in its own chunk (see HomeRest.js).
const HomeSections = A.lazy(() => import("./HomeRest.js").then((m) => ({ default: m.HomeSections })));
const HomeTail = A.lazy(() => import("./HomeRest.js").then((m) => ({ default: m.HomeTail })));

// Becomes true once the browser is idle (after hero has painted), so the
// below-the-fold chunk doesn't compete with the hero image / main bundle.
function useIdleReady() {
  const [ready, setReady] = A.useState(false);
  A.useEffect(() => {
    const go = () => setReady(true);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(go, { timeout: 1500 });
      return () => window.cancelIdleCallback && window.cancelIdleCallback(id);
    }
    const id = setTimeout(go, 300);
    return () => clearTimeout(id);
  }, []);
  return ready;
}

function Home() {
  const ready = useIdleReady();
  const { scrollYProgress: e } = k6(),
        t = P6(e, { stiffness: 100, damping: 30, restDelta: 1e-3 });

  return p.jsxs("div", {
    className: "min-h-screen bg-background font-sans relative",
    children: [
      p.jsx(SEO, {
        title: "Tech Twist Global | BPO Services & Tech Solutions | Call Center, POS & IT Support",
        description: "Tech Twist Global offers premium BPO services including 24/7 call center support, outbound lead generation, custom POS systems, PABX, barcode & biometric solutions. Get your free quote today.",
        keywords: "BPO services, call center Pakistan, outsourcing, customer support, lead generation, POS system, PABX, barcode solutions, biometric attendance, Tech Twist, virtual assistant, taxi dispatch",
        canonical: "https://techtwistglobal.com/",
        structuredData: {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Tech Twist Global",
          url: "https://techtwistglobal.com",
          logo: "https://techtwistglobal.com/images/Tech1.png",
          description: "Premium BPO and technology services company based in Lahore, Pakistan.",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Office #312, Eden Tower, Main Boulevard Gulberg III",
            addressLocality: "Lahore",
            addressCountry: "PK"
          },
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+92-42-34551791",
            contactType: "customer service",
            email: "admin@techtwistglobal.com"
          },
          sameAs: [
            "https://www.facebook.com/share/1AdkGAojZa/",
            "https://www.instagram.com/techtwist_ali"
          ]
        }
      }),
      p.jsx(_e.div, {
        className: "fixed top-0 left-0 right-0 h-0.5 z-[60] origin-left",
        style: {
          scaleX: t,
          background: "linear-gradient(to right, #8b5fcf, #b49bea, #b49bea)"
        }
      }),
      p.jsx(Navbar, {}),
      p.jsxs("main", {
        children: [
          p.jsx(Hero, {}),
          p.jsx(PartnersMarquee, {}),
          ready
            ? p.jsx(A.Suspense, { fallback: p.jsx("div", { style: { minHeight: "100vh" } }), children: p.jsx(HomeSections, {}) })
            : p.jsx("div", { style: { minHeight: "100vh" } })
        ]
      }),
      ready ? p.jsx(A.Suspense, { fallback: null, children: p.jsx(HomeTail, {}) }) : null
    ]
  });
}

export { Home };