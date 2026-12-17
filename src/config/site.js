/**
 * Bee Associates — central site configuration.
 * TODO: replace placeholder values with real data before launch.
 */
export const site = {
  name: "Bee Associates",
  tagline: "Power Your Home. Protect What Matters.",
  description:
    "Trusted solar panel and CCTV camera supply & installation in Cherukunnu, Kannur, Kerala. Free site visit, genuine products, and reliable after-sales support.",
  url: "https://beeassociates.in", // TODO: replace with real domain
  phone: "8943186090",
  phoneDisplay: "89431 86090",
  phoneIntl: "+918943186090",
  whatsappNumber: "918943186090", // wa.me format (no +)
  email: "info@beeassociates.in", // TODO: replace with real email
  address: {
    line1: "First Floor, Haleemas Shopping Center",
    line2: "Opposite Gramapanchayath, Cherukunnu",
    city: "Kannur",
    state: "Kerala",
    pincode: "670301",
    country: "IN",
    full: "First Floor, Haleemas Shopping Center, Opposite Gramapanchayath, Cherukunnu, Kannur - 670301, Kerala, India",
  },
  geo: { lat: 11.9876, lng: 75.3672 }, // TODO: confirm exact coordinates
  hours: {
    display: "Mon – Sat: 9:30 AM – 6:30 PM",
    note: "Sunday: Closed (WhatsApp messages welcome)",
    // schema.org format
    opens: "09:30",
    closes: "18:30",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  },
  areaServed: ["Cherukunnu", "Kannur", "Kannapuram", "Payyannur", "Taliparamba", "Nearby areas"],
  social: {
    facebook: "https://www.facebook.com/beeassociates", // TODO: replace
    instagram: "https://www.instagram.com/beeassociates", // TODO: replace
    youtube: "https://www.youtube.com/@beeassociates", // TODO: replace
    whatsapp: "https://wa.me/918943186090",
  },
  // TODO: replace all stats with real numbers
  stats: [
    { value: 150, suffix: "+", label: "Happy Customers" },
    { value: 200, suffix: "+", label: "Installations" },
    { value: 5, suffix: "+", label: "Years of Service" },
    { value: 24, suffix: "/7", label: "Support Available" },
  ],
  mapQuery: "Haleemas Shopping Center, Cherukunnu, Kannur 670301",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Haleemas+Shopping+Center,+Cherukunnu,+Kannur+670301&output=embed",
  mapDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Haleemas+Shopping+Center,+Cherukunnu,+Kannur+670301",
  // Optional analytics (cookie-free). Uncomment and set your ID to enable.
  // analytics: { plausibleDomain: "beeassociates.in" },
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Solar", href: "#solar" },
  { label: "CCTV", href: "#cctv" },
  { label: "Why Us", href: "#why-us" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];
