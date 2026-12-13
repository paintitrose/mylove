export interface DedicationNames {
  recipient: string;
  sender: string;
  isPersonalized: boolean;
}

const DEFAULT_RECIPIENT = 'mi amor';
const DEFAULT_SENDER = 'Tu persona que se derrite por ti';

function sanitizeName(raw: string | null, maxLen = 36): string | null {
  if (!raw) return null;
  const cleaned = raw
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
  return cleaned.length > 0 ? cleaned : null;
}

/**
 * Reads optional ?para=...&de=... URL query parameters so anyone sharing the
 * public GitHub Pages link can dedicate it by name with zero backend.
 */
export function getDedicationFromUrl(): DedicationNames {
  if (typeof window === 'undefined') {
    return {
      recipient: DEFAULT_RECIPIENT,
      sender: DEFAULT_SENDER,
      isPersonalized: false,
    };
  }

  const params = new URLSearchParams(window.location.search);
  const para = sanitizeName(params.get('para'), 32);
  const de = sanitizeName(params.get('de'), 36);

  return {
    recipient: para ?? DEFAULT_RECIPIENT,
    sender: de ?? DEFAULT_SENDER,
    isPersonalized: Boolean(para || de),
  };
}

export function buildDedicationUrl(para: string, de: string): string {
  const url = new URL(window.location.href);
  url.search = '';
  const cleanPara = sanitizeName(para, 32);
  const cleanDe = sanitizeName(de, 36);
  if (cleanPara) url.searchParams.set('para', cleanPara);
  if (cleanDe) url.searchParams.set('de', cleanDe);
  return url.toString();
}
