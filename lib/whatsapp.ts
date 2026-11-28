import { BUSINESS } from './constants';
export function generateWhatsAppLink(message: string) {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}
