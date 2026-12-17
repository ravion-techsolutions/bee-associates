import { site } from "../config/site";

export function waLink(message) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
}

export function buildQuoteMessage({ name, phone, service, message, extra }) {
  const lines = [
    "Hi Bee Associates, I'd like a free quote.",
    "",
    name ? `Name: ${name}` : null,
    phone ? `Phone: ${phone}` : null,
    service ? `Service: ${service}` : null,
    message ? `Message: ${message}` : null,
    extra ? `Details: ${extra}` : null,
    "",
    "Please get back to me. Thank you!",
  ].filter(Boolean);
  return lines.join("\n");
}
