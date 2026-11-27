// pages/HomeRest.js – Below-the-fold home content, loaded as a separate chunk
// so the first paint (Navbar + Hero) isn't blocked by it.
import { Footer } from "../layout/Footer.js";
import { A, p } from "../lib/vendor.js";
import { About } from "../sections/About.js";
import { Achievements } from "../sections/Achievements.js";
import { CallCenterOps } from "../sections/CallCenterOps.js";
import { CaseStudies } from "../sections/CaseStudies.js";
import { ContactSection } from "../sections/ContactSection.js";
import { Culture } from "../sections/Culture.js";
import { Packages } from "../sections/Packages.js";
import { ServicesSection } from "../sections/ServicesSection.js";
import { Testimonials } from "../sections/Testimonials.js";
import { FAQSection } from "../sections/FAQSection.js";
import { WhyUs } from "../sections/WhyUs.js";
import { ChatWidget } from "../widgets/ChatWidget.js";
import { WhatsAppButton } from "../widgets/WhatsAppButton.js";

// Order here = order on the page (same as before).
function HomeSections() {
  return p.jsxs(A.Fragment, {
    children: [
      p.jsx(About, {}),
      p.jsx(ServicesSection, {}),
      p.jsx(CallCenterOps, {}),
      p.jsx(WhyUs, {}),
      p.jsx(Achievements, {}),
      p.jsx(Culture, {}),
      p.jsx(Testimonials, {}),
      p.jsx(Packages, {}),
      p.jsx(CaseStudies, {}),
      p.jsx(FAQSection, {}),
      p.jsx(ContactSection, {})
    ]
  });
}

function HomeTail() {
  return p.jsxs(A.Fragment, {
    children: [p.jsx(Footer, {}), p.jsx(ChatWidget, {}), p.jsx(WhatsAppButton, {})]
  });
}

export { HomeSections, HomeTail };
