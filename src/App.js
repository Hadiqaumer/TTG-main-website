
import {
  A,
  Ec,
  Kw,
  Qm,
  Ww,
  Xw,
  Yw,
  Zw,
  c2,
  f_,
  fj,
  gS,
  hj,
  l2,
  lt,
  m_,
  p,
  r2,
  xw,
  zN
} from "./lib/vendor.js";

import { Home } from "./pages/Home.js";
import { NotFound } from "./pages/NotFound.js";

// Route-level code splitting
const ContactPage = A.lazy(() =>
  import("./pages/Contact.js").then((m) => ({
    default: m.ContactPage
  }))
);

const ServicesPage = A.lazy(() =>
  import("./pages/Services.js").then((m) => ({
    default: m.ServicesPage
  }))
);

const ServiceDetailPage = A.lazy(() =>
  import("./pages/ServiceDetail.js").then((m) => ({
    default: m.ServiceDetailPage
  }))
);

// Legal Pages
const PrivacyPage = A.lazy(() =>
  import("./pages/LegalPages.js").then((m) => ({
    default: m.PrivacyPolicy
  }))
);

const TermsPage = A.lazy(() =>
  import("./pages/LegalPages.js").then((m) => ({
    default: m.TermsConditions
  }))
);

const CookiesPage = A.lazy(() =>
  import("./pages/LegalPages.js").then((m) => ({
    default: m.CookiesPolicy
  }))
);

const Ok = fj;

const kS = A.forwardRef(
  ({ className: e, ...t }, s) =>
    p.jsx(Yw, {
      ref: s,
      className: lt(
        "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
        e
      ),
      ...t
    })
);

kS.displayName = Yw.displayName;

const Rk = hj(
  "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
  {
    variants: {
      variant: {
        default: "border bg-background text-foreground",
        destructive:
          "destructive group border-destructive bg-destructive text-destructive-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);

const OS = A.forwardRef(
  ({ className: e, variant: t, ...s }, i) =>
    p.jsx(Xw, {
      ref: i,
      className: lt(Rk({ variant: t }), e),
      ...s
    })
);

OS.displayName = Xw.displayName;

const RS = A.forwardRef(
  ({ className: e, ...t }, s) =>
    p.jsx(Ww, {
      ref: s,
      className: lt(
        "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600",
        e
      ),
      "toast-close": "",
      ...t,
      children: p.jsx(gS, {
        className: "h-4 w-4"
      })
    })
);

RS.displayName = Ww.displayName;

const DS = A.forwardRef(
  ({ className: e, ...t }, s) =>
    p.jsx(Zw, {
      ref: s,
      className: lt("text-sm font-semibold", e),
      ...t
    })
);

DS.displayName = Zw.displayName;

const PS = A.forwardRef(
  ({ className: e, ...t }, s) =>
    p.jsx(Kw, {
      ref: s,
      className: lt("text-sm opacity-90", e),
      ...t
    })
);

PS.displayName = Kw.displayName;

function Pk() {
  const { toasts: e } = Qm();

  return p.jsxs(Ok, {
    children: [
      e.map(function ({ id: t, title: s, description: i, action: r, ...l }) {
        return p.jsxs(
          OS,
          {
            ...l,
            children: [
              p.jsxs("div", {
                className: "grid gap-1",
                children: [
                  s && p.jsx(DS, { children: s }),
                  i && p.jsx(PS, { children: i })
                ]
              }),
              r,
              p.jsx(RS, {})
            ]
          },
          t
        );
      }),
      p.jsx(kS, {})
    ]
  });
}

var h4 = r2;
var m4 = l2;
var f2 = c2;

const p4 = h4;


const g4 = A.forwardRef(
  ({ className: e, sideOffset: t = 4, ...s }, i) =>
    p.jsx(m4, {
      children: p.jsx(f2, {
        ref: i,
        sideOffset: t,
        className: lt(
          "z-50 overflow-hidden rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-[--radix-tooltip-content-transform-origin]",
          e
        ),
        ...s
      })
    })
);

g4.displayName = f2.displayName;


const DL = new f_({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false
    }
  }
});

// All Website Routes
function AppRoutes() {
  return p.jsx(A.Suspense, {
    fallback: p.jsx("div", {
      style: {
        minHeight: "100vh"
      }
    }),
    children: p.jsxs(zN, {
      children: [
        p.jsx(Ec, {
          path: "/",
          component: Home
        }),

        p.jsx(Ec, {
          path: "/contact",
          component: ContactPage
        }),

        p.jsx(Ec, {
          path: "/services",
          component: ServicesPage
        }),

        p.jsx(Ec, {
          path: "/services/:slug",
          component: ServiceDetailPage
        }),

        // Privacy Policy
        p.jsx(Ec, {
          path: "/privacy-policy",
          component: PrivacyPage
        }),

        // Terms & Conditions
        p.jsx(Ec, {
          path: "/terms-and-conditions",
          component: TermsPage
        }),

        // Cookies Policy
        p.jsx(Ec, {
          path: "/cookies-policy",
          component: CookiesPage
        }),

        // Not Found
        p.jsx(Ec, {
          component: NotFound
        })
      ]
    })
  });
}

function App() {
  return p.jsx(m_, {
    client: DL,
    children: p.jsxs(p4, {
      children: [
        p.jsx(xw, {
          base: "",
          children: p.jsx(AppRoutes, {})
        }),
        p.jsx(Pk, {})
      ]
    })
  });
}

export {
  App
};