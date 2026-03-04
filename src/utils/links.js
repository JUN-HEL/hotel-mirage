import { siteConfig } from "../data/siteConfig";

export function buildWhatsAppLink(message) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function buildCallLink() {
  return `tel:${siteConfig.phone}`;
}