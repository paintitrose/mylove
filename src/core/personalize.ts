export interface DedicationNames {
  recipient: string;
  sender: string;
  isPersonalized: boolean;
}

const DEFAULT_RECIPIENT = 'mi chiquitita hermosa';
const DEFAULT_SENDER = 'El loco que no te para de amar (Gris)';

function sanitizeName(raw: string | null, maxLen = 36): string | null {
  if (!raw) return null;
  const cleaned = raw
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
  return cleaned.length > 0 ? cleaned : null;
}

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
