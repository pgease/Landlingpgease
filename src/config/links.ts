/**
 * Central support phone & WhatsApp contact configuration for PG Ease Landing site.
 * Override via VITE_SUPPORT_WHATSAPP_NUMBER (defaults to 917701953356).
 */
const env = import.meta.env as Record<string, string | undefined>;

export const SUPPORT_WHATSAPP_NUMBER =
  (env.VITE_SUPPORT_WHATSAPP_NUMBER || '917701953356').replace(/\D/g, '') || '917701953356';

const LOCAL_TEN =
  SUPPORT_WHATSAPP_NUMBER.startsWith('91') && SUPPORT_WHATSAPP_NUMBER.length === 12
    ? SUPPORT_WHATSAPP_NUMBER.slice(2)
    : SUPPORT_WHATSAPP_NUMBER;

export const SUPPORT_PHONE_DISPLAY =
  LOCAL_TEN.length === 10
    ? `+91 ${LOCAL_TEN.slice(0, 5)} ${LOCAL_TEN.slice(5)}`
    : `+${SUPPORT_WHATSAPP_NUMBER}`;

export const SUPPORT_PHONE_TEL = `tel:+${SUPPORT_WHATSAPP_NUMBER}`;

export function supportWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
