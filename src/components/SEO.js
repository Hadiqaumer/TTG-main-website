// components/SEO.js
import { A } from "../lib/vendor.js";
function SEO({ title: e, description: t, keywords: s, canonical: i, ogImage: r = "https://techtwistglobal.com/images/og-image.jpg", ogType: l = "website", structuredData: u }) {
  return A.useEffect(() => {
    document.title = e;
    const d = (m, y, v = false) => {
      const b = v ? "property" : "name";
      let x = document.querySelector(`meta[${b}="${m}"]`);
      x || (x = document.createElement("meta"), x.setAttribute(b, m), document.head.appendChild(x)), x.setAttribute("content", y);
    }, f = (m, y) => {
      let v = document.querySelector(`link[rel="${m}"]`);
      v || (v = document.createElement("link"), v.setAttribute("rel", m), document.head.appendChild(v)), v.setAttribute("href", y);
    };
    if (d("description", t), d("keywords", s), d("robots", "index, follow"), d("author", "Tech Twist Global"), f("canonical", i), d("og:type", l, true), d("og:title", e, true), d("og:description", t, true), d("og:url", i, true), d("og:image", r, true), d("og:site_name", "Tech Twist Global", true), d("twitter:card", "summary_large_image"), d("twitter:title", e), d("twitter:description", t), d("twitter:image", r), d("twitter:url", i), u) {
      let m = document.querySelector("#structured-data");
      m || (m = document.createElement("script"), m.id = "structured-data", m.type = "application/ld+json", document.head.appendChild(m)), m.textContent = JSON.stringify(u);
    }
    return () => {
      const m = document.querySelector("#structured-data");
      m && m.remove();
    };
  }, [e, t, s, i, r, l, u]), null;
}
export {
  SEO
};
