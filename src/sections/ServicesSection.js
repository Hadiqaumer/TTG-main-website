import { Qt } from "../components/ui.js";
import { Ni, _e, ap, cS, fS, lS, lp, mS, oS, p, pS, rS, sS, sp } from "../lib/vendor.js";

const EV = {
  services: [
    {
      icon: ap,
      title: "Inbound Call Center",
      desc: "24/7 customer support, query resolution, and technical helpdesk services ensuring maximum satisfaction.",
      image: "images/colleagues-with-headphones-working-call-center-office.webp",
      iconColor: "from-blue-500 to-cyan-400",
      tagColor: "bg-blue-50 text-blue-700 border-blue-200",
      tags: ["24/7 Support", "CRM Integration", "Call Recording", "QA Monitoring"]
    },
    {
      icon: lp,
      title: "Outbound Call Center",
      desc: "Lead generation, telemarketing, follow-ups and survey campaigns with targeted outreach strategies.",
      image: "images/portrait-multi-ethnic-sale-representative-team-work_13339-54909.webp",
      iconColor: "from-blue-500 to-cyan-400",
      tagColor: "bg-blue-50 text-blue-700 border-blue-200",
      tags: ["Lead Generation", "Cold Calling", "CRM Updates", "Daily Reporting"]
    },
    {
      icon: rS,
      title: "Taxi Dispatch Services",
      desc: "Accurate dispatch coordination, route management and real-time tracking services for taxi fleets.",
      image: "images/taxi-driver-waiting-her-client.webp",
      iconColor: "from-blue-500 to-cyan-400",
      tagColor: "bg-violet-50 text-violet-700 border-violet-200",
      tags: ["Live Dispatch", "Route Management", "24/7 Operations", "Fleet Tracking"]
    },
    {
      icon: oS,
      title: "Order Taking & Booking",
      desc: "Seamless handling of reservations, appointments, and e-commerce order processing around the clock.",
      image: "images/online-applointment-booking-calendar-modish-regristration_31965-40930.webp",
      iconColor: "from-blue-500 to-cyan-400",
      tagColor: "bg-violet-50 text-violet-700 border-violet-200",
      tags: ["Phone Orders", "Reservations", "Appointment Booking", "Order Tracking"]
    },
        {
      icon: oS,
      title: "Guest Reservation & Appointment",
      desc: "Professional guest reservation management, booking coordination and customer assistance to deliver smooth and convenient booking experiences.",
      image: "images/hotel-booking-900.webp",
      iconColor: "from-blue-500 to-cyan-400",
      tagColor: "bg-violet-50 text-violet-700 border-violet-200",
      tags: ["Guest Booking", "Reservation Management", "Booking Support", "24/7 Assistance"]
    },
    {
      icon: oS,
      title: "WhatsApp Customer Support",
      desc: "Manage customer conversations through WhatsApp with prompt responses, order assistance and personalized support to improve customer satisfaction.",
      image: "images/whatsapp.webp",
      iconColor: "from-blue-500 to-cyan-400",
      tagColor: "bg-violet-50 text-violet-700 border-violet-200",
      tags: ["Live Chat Support", "Order Assistance", "Quick Responses", "Customer Queries"]
    },
    {
      icon: oS,
      title: "Sales & Marketing Services",
      desc: "Drive business growth through targeted marketing campaigns, lead generation, sales outreach and customer acquisition strategies.",
      image: "images/marketing.webp",
      iconColor: "from-blue-500 to-cyan-400",
      tagColor: "bg-violet-50 text-violet-700 border-violet-200",
      tags: ["Sales Outreach", "Campaign Management", "Quick Responses", "Customer Acquisition"]
    },
    {
      icon: oS,
      title: "Social Media Marketing",
      desc: "Build your online presence with strategic social media management, engaging content and marketing campaigns that connect your brand with the right audience.",
      image: "images/social.webp",
      iconColor: "from-blue-500 to-cyan-400",
      tagColor: "bg-violet-50 text-violet-700 border-violet-200",
      tags: ["Content Creation", "Social Media Management", "Brand Awareness", "Audience Engagement"]
    },
    {
      icon: oS,
      title: "Maintenance & Technical Services",
      desc: "Keep your business operations running smoothly with technical troubleshooting, system maintenance and dependable support services.",
      image: "images/Maintainance and technical service.webp",
      iconColor: "from-blue-500 to-cyan-400",
      tagColor: "bg-violet-50 text-violet-700 border-violet-200",
      tags: ["Technical Support", "System Maintenance", "Troubleshooting", "Service Assistance"]
    },
    {
      icon: oS,
      title: "Property & Product Sourcing",
      desc: "Find suitable properties and products through dedicated research, market comparisons and sourcing assistance tailored to your requirements.",
      image: "images/Property and products hunting.webp",
      iconColor: "from-blue-500 to-cyan-400",
      tagColor: "bg-violet-50 text-violet-700 border-violet-200",
      tags: ["Property Search", "Product Research", "Market Comparison", "Sourcing Assistance"]
    },
    {
      icon: oS,
      title: "IT & Software Services",
      desc: "Simplify business operations with professional IT solutions, custom software development, website services and technology integration.",
      image: "images/it-software-services-900.webp",
      iconColor: "from-blue-500 to-cyan-400",
      tagColor: "bg-violet-50 text-violet-700 border-violet-200",
      tags: ["Software Development", "Website Solutions", "System Integration", "IT Consulting"]
    },
    {
      icon: oS,
      title: "Email Marketing Services",
      desc: "Grow customer relationships through targeted email campaigns, engaging newsletters and automated follow-ups designed to increase engagement, generate leads and drive conversions.",
      image: "images/email-marketing.webp",
      iconColor: "from-blue-500 to-cyan-400",
      tagColor: "bg-violet-50 text-violet-700 border-violet-200",
      tags: ["Email Campaigns", "Newsletter Management", "Lead Nurturing", "Audience Targeting"]
    }
  ]
  
};

const Ya = {
  category: "Custom POS Systems for Restaurants & Retail",
  emoji: "💻",
  color: "from-blue-500 to-cyan-400",
  tagColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
  services: [
    {
      icon: mS,
      title: "POS for Grocery",
      desc: "Fast, reliable point-of-sale systems with inventory management, barcode scanning and billing.",
      image: "images/clients-assisted-by-salesman-eco-store.webp",
      tags: ["Barcode Scanning", "Inventory Mgmt", "Multi-cashier", "Daily Reports"]
    },
    {
      icon: pS,
      title: "POS for Restaurant",
      desc: "Complete restaurant billing, table management, kitchen order display and menu management system.",
      image: "images/tablet-with-menu-it-that-says-appetizer-screen_1165271-435.webp",
      tags: ["Table Management", "Kitchen Display", "Split Billing", "Menu Builder"]
    },
    {
      icon: fS,
      title: "POS for Pharmacy",
      desc: "Pharmacy management with medicine inventory, expiry tracking, prescriptions and sales reporting.",
      image: "images/point-sale-system-cash-register-machine-desk_493806-18449.webp",
      tags: ["Expiry Tracking", "Prescriptions", "Auto Reorder", "Tax Reports"]
    },
    {
      icon: lS,
      title: "PABX & Hardware Integration",
      desc: "Custom PABX systems and seamless hardware device integration with automation solutions.",
      image: "images/headset-with-telephone-devices-office-desk-customer-service_926199-3802614.webp",
      tags: ["IP PABX Setup", "IVR Config", "Call Routing", "On-site Support"]
    },
    {
      icon: sS,
      title: "Barcode Solutions",
      desc: "End-to-end barcode generation, scanning systems and label printing for inventory and retail.",
      image: "images/close-up-worker-manages-cargo-barcode-scanning-distribution-hub_482257-129561.webp",
      tags: ["Label Printing", "QR Code", "Scanner Supply", "Bulk Generation"]
    },
    {
      icon: cS,
      title: "Biometric Attendance",
      desc: "Secure fingerprint and face recognition attendance tracking systems for offices and factories.",
      image: "images/y2bl0xy2bl.webp",
      tags: ["Fingerprint", "Face Recognition", "Payroll Sync", "Leave Tracking"]
    }
  ]
};

// ---- Tech Twist service card configuration ----

const SERVICE_SLUGS = {
  "Inbound Call Center": "inbound-call-center",
  "Outbound Call Center": "outbound-call-center",
  "Taxi Dispatch Services": "taxi-dispatch-services",
  "Order Taking & Booking": "order-taking-booking",
  "Guest Reservation & Appointment": "guest-reservation-appointment",
  "WhatsApp Customer Support": "whatsapp-customer-support",
  "Sales & Marketing Services": "sales-marketing-services",
  "Social Media Marketing": "social-media-marketing",
  "Maintenance & Technical Services": "maintenance-technical-services",
  "Property & Product Sourcing": "property-product-sourcing",
  "IT & Software Services": "it-software-services",
  "Email Marketing Services": "email-marketing-services",
  "POS for Grocery": "pos-for-grocery",
  "POS for Restaurant": "pos-for-restaurant",
  "POS for Pharmacy": "pos-for-pharmacy",
  "PABX & Hardware Integration": "pabx-hardware-integration",
  "Barcode Solutions": "barcode-solutions",
  "Biometric Attendance": "biometric-attendance"
};

const TT = {
  navy: "#161C5B",
  ink: "#454B7A",
  phone: "+924234551791"
};

const TT_ACCENTS = ["#8B5CD0", "#2F8A5D", "#B9582F", "#2F63B8"];

const TT_STEPS = [
  { bg: "#D5EEDF", bd: "#A9D9BD", fg: "#2F8A5D" },
  { bg: "#E6DDF8", bd: "#C9B8EE", fg: "#6D3FBF" },
  { bg: "#FFE3D6", bd: "#F5BFA6", fg: "#B9582F" },
  { bg: "#DCE8FA", bd: "#B6CDF0", fg: "#2F63B8" }
];

// Every tag now has its own matching icon. Icon names are defined in TT_ICON_HTML below.
const TT_TAG_ICONS = {
  // Inbound Call Center
  "24/7 Support": "clock",
  "CRM Integration": "db",
  "Call Recording": "mic",
  "QA Monitoring": "shield",

  // Outbound Call Center
  "Lead Generation": "users",
  "Cold Calling": "phone",
  "CRM Updates": "db",
  "Daily Reporting": "chart",

  // Taxi Dispatch
  "Live Dispatch": "navigation",
  "Route Management": "route",
  "24/7 Operations": "clock",
  "Fleet Tracking": "pin",

  // Order Taking & Booking
  "Phone Orders": "phone",
  "Reservations": "calendar",
  "Appointment Booking": "usercheck",
  "Order Tracking": "truck",

  // Guest Reservation & Appointment
  "Guest Booking": "usercheck",
  "Reservation Management": "calendar",
  "Booking Support": "headset",
  "24/7 Assistance": "clock",

  // WhatsApp Customer Support
  "Live Chat Support": "chat",
  "Order Assistance": "cart",
  "Quick Responses": "zap",
  "Customer Queries": "help",

  // Sales & Marketing
  "Sales Outreach": "phone",
  "Campaign Management": "megaphone",
  "Customer Acquisition": "userplus",

  // Social Media Marketing
  "Content Creation": "edit",
  "Social Media Management": "share",
  "Brand Awareness": "eye",
  "Audience Engagement": "heart",

  // Maintenance & Technical
  "Technical Support": "headset",
  "System Maintenance": "sliders",
  "Troubleshooting": "wrench",
  "Service Assistance": "lifebuoy",

  // Property & Product Sourcing
  "Property Search": "home",
  "Product Research": "search",
  "Market Comparison": "trend",
  "Sourcing Assistance": "box",

  // IT & Software
  "Software Development": "code",
  "Website Solutions": "globe",
  "System Integration": "link",
  "IT Consulting": "bulb",

  // Email Marketing
  "Email Campaigns": "mail",
  "Newsletter Management": "doc",
  "Lead Nurturing": "sprout",
  "Audience Targeting": "target",

  // POS for Grocery
  "Barcode Scanning": "barcode",
  "Inventory Mgmt": "box",
  "Multi-cashier": "users",
  "Daily Reports": "chart",

  // POS for Restaurant
  "Table Management": "grid",
  "Kitchen Display": "monitor",
  "Split Billing": "card",
  "Menu Builder": "list",

  // POS for Pharmacy
  "Expiry Tracking": "clock",
  "Prescriptions": "medical",
  "Auto Reorder": "refresh",
  "Tax Reports": "doc",

  // PABX & Hardware
  "IP PABX Setup": "phone",
  "IVR Config": "sliders",
  "Call Routing": "route",
  "On-site Support": "wrench",

  // Barcode Solutions
  "Label Printing": "printer",
  "QR Code": "qr",
  "Scanner Supply": "box",
  "Bulk Generation": "layers",

  // Biometric Attendance
  "Fingerprint": "fingerprint",
  "Face Recognition": "face",
  "Payroll Sync": "dollar",
  "Leave Tracking": "calendar"
};

// Inner SVG markup (24x24, stroke style) for the icons that TtIcon does not draw itself.
const TT_ICON_HTML = {
  mic: '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
  navigation: '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
  route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  usercheck: '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/>',
  userplus: '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/>',
  truck: '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  headset: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
  chat: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
  zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  megaphone: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
  sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  lifebuoy: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"/><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"/><line x1="14.83" y1="9.17" x2="19.07" y2="4.93"/><line x1="4.93" y1="19.07" x2="9.17" y2="14.83"/>',
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  trend: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"/>',
  mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
  doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
  sprout: '<path d="M12 22v-9"/><path d="M12 13c0-4 3-6 7-6 0 4-3 6-7 6z"/><path d="M12 15c0-3-2-5-6-5 0 3 2 5 6 5z"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
  card: '<rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>',
  list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
  medical: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>',
  refresh: '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
  printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  qr: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h3M20 17v4"/>',
  layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  fingerprint: '<path d="M12 11a3 3 0 0 0-3 3c0 2 .5 4 1.5 6"/><path d="M12 7a7 7 0 0 0-7 7c0 2 .4 3.5 1 5"/><path d="M12 3a11 11 0 0 0-9 6"/><path d="M12 11a3 3 0 0 1 3 3c0 3-.7 5-2 7"/><path d="M12 7a7 7 0 0 1 7 7c0 2-.3 3.5-.8 5"/><path d="M16 4.5A11 11 0 0 1 21 9"/>',
  face: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',
  dollar: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>'
};

const TT_CSS = `
.tt-card{
  transition:transform .3s ease,box-shadow .3s ease;
  box-shadow:0 1px 2px rgba(22,28,91,.05),0 18px 40px -14px rgba(139,92,208,.25)
}
.tt-card:hover{
  transform:translateY(-6px);
  box-shadow:0 2px 4px rgba(22,28,91,.05),0 32px 56px -16px rgba(139,92,208,.35)
}
.tt-flow{
  background-size:200% 100%;
  animation:tt-flow 3s linear infinite
}
@keyframes tt-flow{
  0%{background-position:200% 0}
  100%{background-position:0 0}
}
.tt-hero-img{transition:transform .7s ease}
.tt-card:hover .tt-hero-img{transform:scale(1.06)}
.tt-step{transition:transform .2s ease}
.tt-step:hover{transform:translateY(-3px)}
.tt-go{
  cursor:pointer;
  transition:transform .25s ease,box-shadow .25s ease;
  box-shadow:0 10px 22px -8px rgba(22,28,91,.55)
}
.tt-go:hover{
  transform:scale(1.08) rotate(-8deg);
  box-shadow:0 14px 28px -8px rgba(22,28,91,.55)
}
.tt-go:focus-visible{
  outline:3px solid #8B5CD0;
  outline-offset:3px
}
.tt-call{transition:transform .2s ease}
.tt-call:hover{transform:scale(1.1)}
.tt-call:focus-visible{
  outline:3px solid #8B5CD0;
  outline-offset:3px
}

/* Call Center & BPO: 4 desktop, 2 tablet, 1 mobile */
.tt-call-center-grid{
  display:grid;
  grid-template-columns:repeat(4, minmax(0, 1fr));
  gap:20px;
}

/* POS Systems: 3 desktop, 2 tablet, 1 mobile */
.tt-pos-grid{
  display:grid;
  grid-template-columns:repeat(3, minmax(0, 1fr));
  gap:20px;
}

@media (max-width:1023px){
  .tt-call-center-grid,
  .tt-pos-grid{
    grid-template-columns:repeat(2, minmax(0, 1fr));
  }
}

@media (max-width:639px){
  .tt-call-center-grid,
  .tt-pos-grid{
    grid-template-columns:1fr;
  }
}

@media (prefers-reduced-motion: reduce){
  .tt-flow{animation:none}
  .tt-card,.tt-step,.tt-go,.tt-hero-img{transition:none}
}
`;

function TtIcon({ name, size = 21 }) {
  const a = {
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  };

  // Icons defined as SVG markup in TT_ICON_HTML
  if (TT_ICON_HTML[name]) {
    return p.jsx("svg", {
      ...a,
      strokeWidth: 2,
      dangerouslySetInnerHTML: { __html: TT_ICON_HTML[name] }
    });
  }

  if (name === "users") {
    return p.jsxs("svg", {
      ...a,
      children: [
        p.jsx("path", { d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" }),
        p.jsx("circle", { cx: 9, cy: 7, r: 4 }),
        p.jsx("path", { d: "M23 21v-2a4 4 0 0 0-3-3.87" }),
        p.jsx("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" })
      ]
    });
  }

  if (name === "phone") {
    return p.jsx("svg", {
      ...a,
      children: p.jsx("path", {
        d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
      })
    });
  }

  if (name === "db") {
    return p.jsxs("svg", {
      ...a,
      children: [
        p.jsx("ellipse", { cx: 12, cy: 5, rx: 9, ry: 3 }),
        p.jsx("path", { d: "M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" }),
        p.jsx("path", { d: "M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" })
      ]
    });
  }

  if (name === "chart") {
    return p.jsxs("svg", {
      ...a,
      children: [
        p.jsx("line", { x1: 18, y1: 20, x2: 18, y2: 10 }),
        p.jsx("line", { x1: 12, y1: 20, x2: 12, y2: 4 }),
        p.jsx("line", { x1: 6, y1: 20, x2: 6, y2: 14 })
      ]
    });
  }

  if (name === "clock") {
    return p.jsxs("svg", {
      ...a,
      children: [
        p.jsx("circle", { cx: 12, cy: 12, r: 10 }),
        p.jsx("polyline", { points: "12 6 12 12 16 14" })
      ]
    });
  }

  if (name === "pin") {
    return p.jsxs("svg", {
      ...a,
      children: [
        p.jsx("path", { d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" }),
        p.jsx("circle", { cx: 12, cy: 10, r: 3 })
      ]
    });
  }

  if (name === "barcode") {
    return p.jsx("svg", {
      ...a,
      strokeWidth: 2,
      children: p.jsx("path", {
        d: "M3 5v14M7 5v14M11 5v14M14 5v14M18 5v14M21 5v14"
      })
    });
  }

  if (name === "box") {
    return p.jsxs("svg", {
      ...a,
      children: [
        p.jsx("path", { d: "M21 16V8l-9-5-9 5v8l9 5 9-5z" }),
        p.jsx("polyline", { points: "3.3 7 12 12 20.7 7" }),
        p.jsx("line", { x1: 12, y1: 22, x2: 12, y2: 12 })
      ]
    });
  }

  return p.jsx("svg", {
    ...a,
    strokeWidth: 2.8,
    children: p.jsx("polyline", { points: "20 6 9 17 4 12" })
  });
}

function ServiceCard({ service: t, index: i, onContact }) {
  const [, goTo] = Ni();
  return p.jsxs("article", {
    className: "tt-card",
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      boxSizing: "border-box",
      padding: 0,
      borderRadius: 30,
      overflow: "hidden",
      background: "radial-gradient(90% 55% at 100% 0%, rgba(255,255,255,.8) 0%, transparent 60%), linear-gradient(150deg, #EFF9F2 0%, #F4F0FC 52%, #FFF5F6 100%)",
      border: "1px solid rgba(255,255,255,.85)"
    },
    children: [
      p.jsx("div", {
        "aria-hidden": "true",
        style: {
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage: "linear-gradient(rgba(22,28,91,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(22,28,91,.05) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
          WebkitMaskImage: "linear-gradient(to bottom, #000 5%, transparent 55%)",
          maskImage: "linear-gradient(to bottom, #000 5%, transparent 55%)"
        }
      }),

      // Service image - increased height, no animated waves
      p.jsxs("div", {
        style: {
          position: "relative",
          height: 220,
          flex: "none",
          overflow: "hidden"
        },
        children: [
          p.jsx("img", {
            className: "tt-hero-img",
            src: t.image,
            alt: "",
            loading: "lazy",
            style: {
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover"
            }
          }),

          // p.jsx("div", {
          //   "aria-hidden": "true",
          //   style: {
          //     position: "absolute",
          //     inset: 0,
          //     background: "linear-gradient(180deg, rgba(22,28,91,.30) 0%, rgba(70,45,140,.55) 55%, rgba(22,28,91,.80) 100%)"
          //   }
          // }),

          p.jsx("a", {
            href: `tel:${TT.phone}`,
            className: "tt-call",
            "aria-label": `Call us about ${t.title}`,
            style: {
              position: "absolute",
              left: 14,
              top: 14,
              width: 36,
              height: 36,
              borderRadius: 12,
              background: "rgba(255,255,255,.95)",
              border: "1.5px solid #CFC0F0",
              color: "#8B5CD0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textDecoration: "none",
              boxShadow: "0 6px 14px -6px rgba(22,28,91,.6)"
            },
            children: p.jsx(TtIcon, { name: "phone", size: 17 })
          })
        ]
      }),

      p.jsxs("div", {
        style: {
          position: "relative",
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          padding: "0 18px 18px"
        },
        children: [
          p.jsx("div", {
            style: {
              position: "relative",
              zIndex: 2,
              margin: "-36px -8px 0",
              padding: "12px 4px 10px",
              boxSizing: "border-box",
              borderRadius: 20,
              background: "rgba(255,255,255,.5)",
              border: "1px solid rgba(255,255,255,.9)",
              WebkitBackdropFilter: "blur(10px)",
              backdropFilter: "blur(10px)",
              boxShadow: "0 14px 30px -18px rgba(22,28,91,.3)"
            },
            children: p.jsx("div", {
              style: { position: "relative" },
              children: p.jsx("ol", {
                className: "tt-steps",
                style: {
                  position: "relative",
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                  display: "grid",
                  gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                  gap: 2
                },
                children: t.tags.map((tag, k) => {
                  const c = TT_STEPS[k % TT_STEPS.length];

                  return p.jsxs("li", {
                    className: "tt-step",
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 6,
                      padding: 0,
                      textAlign: "center"
                    },
                    children: [
                      p.jsx("span", {
                        style: {
                          width: 36,
                          height: 36,
                          borderRadius: 999,
                          background: c.bg,
                          border: `1.5px solid ${c.bd}`,
                          color: c.fg,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          boxSizing: "border-box"
                        },
                        children: p.jsx(TtIcon, {
                          name: TT_TAG_ICONS[tag] || "check",
                          size: 17
                        })
                      }),

                      p.jsx("span", {
                        style: {
                          fontSize: 10,
                          fontWeight: 700,
                          lineHeight: 1.25,
                          letterSpacing: "-0.01em",
                          color: TT.navy
                        },
                        children: tag
                      })
                    ]
                  }, tag);
                })
              })
            })
          }),

          p.jsx("div", {
            style: {
              flexGrow: 1,
              minHeight: 14
            }
          }),

          p.jsxs("div", {
            style: {
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10
            },
            children: [
              p.jsx("h4", {
                style: {
                  margin: 0,
                  fontSize: 17,
                  lineHeight: 1.25,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: "#000000"
                },
                children: t.title
              }),

              p.jsx("button", {
                type: "button",
                className: "tt-go",
                onClick: () => (SERVICE_SLUGS[t.title] ? goTo(`/services/${SERVICE_SLUGS[t.title]}`) : onContact()),
                "aria-label": `View ${t.title}`,
                style: {
                  flex: "none",
                  width: 34,
                  height: 34,
                  borderRadius: 999,
                  border: "none",
                  background: TT.navy,
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                },
                children: p.jsxs("svg", {
                  viewBox: "0 0 24 24",
                  width: 16,
                  height: 16,
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: 2.5,
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  "aria-hidden": "true",
                  children: [
                    p.jsx("line", { x1: 7, y1: 17, x2: 17, y2: 7 }),
                    p.jsx("polyline", { points: "7 7 17 7 17 17" })
                  ]
                })
              })
            ]
          }),

          p.jsx("p", {
            style: {
              position: "relative",
              margin: "8px 0 0",
              fontSize: 13,
              lineHeight: 1.55,
              color: TT.ink
            },
            children: t.desc
          })
        ]
      })
    ]
  });
}

function ServicesSection() {
  const e = (t) => {
    document.querySelector(t)?.scrollIntoView({ behavior: "smooth" });
  };

  return Ni(), p.jsxs("section", {
    id: "services",
    className: "py-6 relative overflow-hidden",
    style: {
      background: "linear-gradient(to bottom, #f8fafc 0%, #f1f5f9 100%)"
    },
    children: [
      p.jsx("style", { children: TT_CSS }),

      // p.jsx("div", {
      //   className: "absolute inset-0 opacity-40",
      //   style: {
      //     backgroundImage: "linear-gradient(rgba(148,163,184,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.15) 1px, transparent 1px)",
      //     backgroundSize: "40px 40px"
      //   }
      // }),

      p.jsxs("div", {
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
        children: [
          p.jsx("div", {
            className: "text-center max-w-3xl mx-auto mb-10",
            children: p.jsxs(_e.div, {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "space-y-5",
              children: [
                p.jsxs("div", {
                  className: "inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs",
                  children: [
                    p.jsx("div", { className: "w-8 h-0.5 bg-primary rounded" }),
                    "Our Expertise",
                    p.jsx("div", { className: "w-8 h-0.5 bg-primary rounded" })
                  ]
                }),

                p.jsxs("h3", {
className: "text-4xl sm:text-5xl md:text-5xl lg:text-5xl font-black text-foreground leading-[1.1]",                  children: [
                    "Comprehensive Solutions ",
                    p.jsx("span", {
                      className: "text-gradient-warm",
                      children: "for Modern Business"
                    })
                  ]
                }),

                p.jsx("p", {
                  className: "text-muted-foreground text-lg leading-relaxed",
                  children: "From call center operations to advanced tech integrations we deliver end-to-end business solutions."
                })
              ]
            })
          }),

          p.jsxs("div", {
            className: "mb-20",
            children: [
              p.jsxs(_e.div, {
                initial: { opacity: 0, x: -20 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                className: "flex items-center gap-4 mb-10",
                children: [
                  p.jsx("span", { className: "text-2xl", children: "📞" }),
                  p.jsx("h4", {
                    className: "text-2xl font-bold text-foreground",
                    children: "24/7 Call Center & BPO Services"
                  }),
                  p.jsx("div", {
                    className: "h-px flex-1 bg-gradient-to-r from-blue-500 to-purple-400 opacity-30"
                  })
                ]
              }),

              p.jsx("div", {
                className: "tt-call-center-grid",
                children: EV.services.map((t, s) =>
                  p.jsx(_e.div, {
                    initial: { opacity: 0, y: 30 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, margin: "-40px" },
                    transition: { duration: 0.5, delay: s * 0.08 },
                    style: { height: "100%" },
                    children: p.jsx(ServiceCard, {
                      service: t,
                      index: s,
                      onContact: () => e("#contact")
                    })
                  }, t.title)
                )
              })
            ]
          }),

          p.jsxs("div", {
            className: "mb-20",
            children: [
              p.jsxs(_e.div, {
                initial: { opacity: 0, x: -20 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                className: "flex items-center gap-4 mb-10",
                children: [
                  p.jsx("span", { className: "text-2xl", children: Ya.emoji }),
                  p.jsx("h4", {
                    className: "text-2xl font-bold text-foreground",
                    children: Ya.category
                  }),
                  p.jsx("div", {
                    className: `h-px flex-1 bg-gradient-to-r ${Ya.color} opacity-30`
                  })
                ]
              }),

              p.jsx("div", {
                className: "tt-pos-grid",
                children: Ya.services.map((t, s) =>
                  p.jsx(_e.div, {
                    initial: { opacity: 0, y: 30 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, margin: "-40px" },
                    transition: { duration: 0.5, delay: s * 0.08 },
                    style: { height: "100%" },
                    children: p.jsx(ServiceCard, {
                      service: t,
                      index: s,
                      onContact: () => e("#contact")
                    })
                  }, t.title)
                )
              })
            ]
          }),

          p.jsx(_e.div, {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            className: "text-center mt-4",
            children: p.jsxs(Qt, {
              size: "lg",
              onClick: () => e("#contact"),
              className: "h-14 px-10 rounded-xl font-bold btn-shine text-white border-0 shadow-lg shadow-primary/20",
              children: [
                "Discuss Your Needs ",
                p.jsx(sp, { className: "ml-2 h-5 w-5" })
              ]
            })
          })
        ]
      })
    ]
  });
}

export {
  ServicesSection
};