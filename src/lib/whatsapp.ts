export const WHATSAPP_NUMBER = "919904672828";
export const DEFAULT_DEMO_MESSAGE =
  "Hello Accurest Team, I would like to understand how Accurest Business Management Software can help manage my business. Please contact me to arrange a free product demo.";

export function getWhatsAppUrl(message = DEFAULT_DEMO_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
