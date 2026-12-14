import { CONTACT_SUBMISSION } from '../config/contact';
import { CUSTOM_MEDIA } from '../config/responsive';
import { ContactSubmissionError } from './contactSubmission';

interface TurnstileApi {
  render(container: HTMLElement, options: {
    sitekey: string;
    theme: 'dark';
    language: 'pl';
    size: 'compact' | 'normal';
    appearance: 'interaction-only';
    retry: 'never';
    'refresh-expired': 'never';
    'refresh-timeout': 'never';
    'response-field': false;
    callback: (token: string) => void;
    'before-interactive-callback': () => void;
    'error-callback': () => void;
    'expired-callback': () => void;
    'timeout-callback': () => void;
    'unsupported-callback': () => void;
  }): string;
  remove(widgetId: string): void;
}

const getTurnstile = () => (window as Window & { turnstile?: TurnstileApi }).turnstile;
let scriptLoad: Promise<TurnstileApi> | undefined;

function loadTurnstile(): Promise<TurnstileApi> {
  const existing = getTurnstile();
  if (existing) return Promise.resolve(existing);

  return scriptLoad ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement('script');
    const fail = () => {
      clearTimeout(timeout);
      script.remove();
      reject(new ContactSubmissionError('verification'));
    };
    const timeout = setTimeout(fail, CONTACT_SUBMISSION.requestTimeoutMs);
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.onerror = fail;
    script.onload = () => {
      const turnstile = getTurnstile();
      if (!turnstile) return fail();
      clearTimeout(timeout);
      resolve(turnstile);
    };
    document.head.append(script);
  }).finally(() => { scriptLoad = undefined; });
}

export async function verifyContactSubmission(container: HTMLElement, signal: AbortSignal): Promise<string> {
  signal.throwIfAborted();
  const turnstile = await loadTurnstile();
  signal.throwIfAborted();

  let widgetId: string | undefined;
  const attempt = new AbortController();
  try {
    return await new Promise<string>((resolve, reject) => {
      const fail = () => reject(new ContactSubmissionError('verification'));
      const timeout = setTimeout(fail, 120_000);
      attempt.signal.addEventListener('abort', () => clearTimeout(timeout), { once: true });
      signal.addEventListener('abort', fail, { once: true, signal: attempt.signal });

      widgetId = turnstile.render(container, {
        sitekey: CONTACT_SUBMISSION.turnstileSiteKey,
        theme: 'dark',
        language: 'pl',
        size: window.matchMedia(CUSTOM_MEDIA['--below-mobile']).matches ? 'compact' : 'normal',
        appearance: 'interaction-only',
        retry: 'never',
        'refresh-expired': 'never',
        'refresh-timeout': 'never',
        'response-field': false,
        callback: (token) => { if (token) resolve(token); else fail(); },
        'before-interactive-callback': () => container.scrollIntoView({ block: 'nearest' }),
        'error-callback': fail,
        'expired-callback': fail,
        'timeout-callback': fail,
        'unsupported-callback': fail,
      });
    });
  } catch {
    throw new ContactSubmissionError('verification');
  } finally {
    attempt.abort();
    if (widgetId !== undefined) turnstile.remove(widgetId);
  }
}
