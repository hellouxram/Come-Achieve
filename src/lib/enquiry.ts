/**
 * Enquiry submission. Keeps the live site's contract unchanged:
 *   POST /api/contact  (JSON)
 *   body: { fullName, email, phone, background, interestedDomain, message, website, startedAt }
 *   response: { ok: boolean, message?: string, fieldErrors?: Record<field, string> }
 * `website` is the honeypot and `startedAt` the time-on-page check the existing
 * Netlify Function uses for spam filtering.
 */

export const backgrounds = ['Student', 'IT Professional', 'Non-IT Professional', 'Fresher', 'Other'] as const;
/** Exact string the live form sends; kept so existing reporting still matches. */
export const NOT_SURE = 'Not sure yet — I need guidance';

export interface EnquiryValues {
  fullName: string;
  email: string;
  phone: string;
  background: string;
  interestedDomain: string;
  message: string;
}
export type EnquiryField = keyof EnquiryValues;
export type FieldErrors = Partial<Record<EnquiryField, string>>;

export const emptyEnquiry: EnquiryValues = {
  fullName: '',
  email: '',
  phone: '',
  background: '',
  interestedDomain: '',
  message: '',
};

export const fieldOrder: EnquiryField[] = ['fullName', 'email', 'phone', 'background', 'interestedDomain', 'message'];

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateField(field: EnquiryField, raw: string): string | undefined {
  const v = raw.trim();
  switch (field) {
    case 'fullName':
      if (v.length < 2) return 'Enter your full name.';
      if (v.length > 80) return 'Keep your name under 80 characters.';
      if (/[<>{}]/.test(v)) return 'Remove special characters like < > from your name.';
      return;
    case 'email':
      if (!v) return 'Enter your email address.';
      if (v.length > 254 || !emailRe.test(v)) return 'Enter a valid email address, like name@example.com.';
      return;
    case 'phone': {
      if (!v) return 'Enter your phone number.';
      if (!/^\+?[\d\s()-]+$/.test(v)) return 'Use digits only, optionally starting with +.';
      const digits = v.replace(/\D/g, '').length;
      if (digits < 10 || digits > 15) return 'Enter a phone number with 10 to 15 digits.';
      return;
    }
    case 'background':
      return (backgrounds as readonly string[]).includes(v) ? undefined : 'Choose your current background.';
    case 'interestedDomain':
      return v ? undefined : 'Choose the course or domain you are interested in.';
    case 'message':
      return v.length > 2000 ? 'Keep your message under 2000 characters.' : undefined;
  }
}

export function validateAll(values: EnquiryValues): FieldErrors {
  const errors: FieldErrors = {};
  for (const f of fieldOrder) {
    const e = validateField(f, values[f]);
    if (e) errors[f] = e;
  }
  return errors;
}

export type SubmitResult =
  | { status: 'success' }
  | { status: 'error'; message: string; fieldErrors?: FieldErrors }
  | { status: 'unavailable' };

const GENERIC_ERROR =
  'We couldn’t send your enquiry just now. Please try again in a moment, or call us directly.';

export async function submitEnquiry(
  values: EnquiryValues,
  extra: { website: string; startedAt: number },
): Promise<SubmitResult> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        ...Object.fromEntries(fieldOrder.map((f) => [f, values[f].trim()])),
        ...extra,
      }),
      signal: controller.signal,
    });

    const isJson = (res.headers.get('content-type') ?? '').includes('application/json');
    // No function deployed: Netlify/Vite answers 404/405, or the SPA fallback returns HTML.
    if (res.status === 404 || res.status === 405 || !isJson) return { status: 'unavailable' };

    const data: unknown = await res.json().catch(() => null);
    if (data && typeof data === 'object' && 'ok' in data && typeof data.ok === 'boolean') {
      const body = data as { ok: boolean; message?: string; fieldErrors?: FieldErrors };
      // Only report success when the server explicitly confirms it.
      if (body.ok && res.ok) return { status: 'success' };
      return { status: 'error', message: body.message || GENERIC_ERROR, fieldErrors: body.fieldErrors };
    }
    return { status: 'error', message: GENERIC_ERROR };
  } catch {
    return { status: 'error', message: GENERIC_ERROR };
  } finally {
    window.clearTimeout(timer);
  }
}
