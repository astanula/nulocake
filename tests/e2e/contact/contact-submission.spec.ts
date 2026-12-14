import type { Page } from '@playwright/test';
import { test, expect } from '../fixtures/base-fixture';
import { testConfig, navLinkSelector } from '../test-config';
import { waitForHydration } from '../helpers/hydration';
import { CAKE_FLAVORS } from '../../../src/config/cakeFlavors';
import { CONTACT_IMAGES, CONTACT_SUBMISSION, MESSAGE_FALLBACK } from '../../../src/config/contact';

const uploadUrl = `https://api.cloudinary.com/v1_1/${CONTACT_SUBMISSION.cloudinaryCloudName}/image/upload`;
const uploadedImageUrl = 'https://res.cloudinary.com/gaywqckp/image/upload/inspiration.png';
const turnstileUrl = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
const corsHeaders = { 'access-control-allow-origin': '*' };
interface ImageFixture {
  name: string;
  type: string;
  size?: number;
}

const image = (name = 'inspiration.png') => ({
  name,
  type: 'image/png',
});

async function selectImages(page: Page, files: ImageFixture[]) {
  await page.locator('[data-image-input]').evaluate((input: HTMLInputElement, fixtures) => {
    const png = Uint8Array.from(
      atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII='),
      (char) => char.charCodeAt(0),
    );
    const transfer = new DataTransfer();
    fixtures.forEach(({ name, type, size }) => {
      transfer.items.add(new File([size ? new Uint8Array(size) : png], name, { type, lastModified: 1 }));
    });
    input.files = transfer.files;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, files);
}

async function openContactPage(page: Page) {
  await page.goto(testConfig.routes.kontakt);
  await waitForHydration(page);
}

async function mockTurnstile(page: Page, interactive = false) {
  await page.route(turnstileUrl, (route) => route.fulfill({
    contentType: 'application/javascript',
    body: `(() => {
      const widgets = new Map();
      let count = 0;
      window.turnstile = {
        render(container, options) {
          const id = String(++count);
          const button = document.createElement('button');
          button.type = 'button';
          button.textContent = 'Verify test challenge';
          button.dataset.sitekey = options.sitekey;
          button.dataset.size = options.size;
          const verify = () => options.callback('test-token-' + id);
          widgets.set(id, button);
          if (${interactive}) {
            container.append(button);
            button.addEventListener('click', verify);
            options['before-interactive-callback']();
          } else {
            queueMicrotask(verify);
          }
          return id;
        },
        remove(id) {
          widgets.get(id).remove();
          widgets.delete(id);
        }
      };
    })();`,
  }));
}

async function captureFormspark(page: Page, status = 200) {
  const payloads: Record<string, unknown>[] = [];
  await page.route(CONTACT_SUBMISSION.formsparkUrl, async (route) => {
    payloads.push(route.request().postDataJSON());
    await route.fulfill({ status, headers: corsHeaders, contentType: 'application/json', body: '{}' });
  });
  return payloads;
}

async function captureUploads(page: Page) {
  const bodies: string[] = [];
  await page.route(uploadUrl, async (route) => {
    bodies.push(route.request().postDataBuffer()!.toString());
    await route.fulfill({ headers: corsHeaders, json: { secure_url: uploadedImageUrl } });
  });
  return bodies;
}

async function sendEnquiry(page: Page) {
  await page.getByLabel('E-mail', { exact: true }).fill('anna@example.com');
  await page.getByRole('button', { name: 'Wyślij wiadomość' }).click();
}

async function holdProviderFetch(page: Page, url: string) {
  await page.evaluate((target) => {
    const state = { started: 0, aborted: 0, hold: true };
    (window as any).__providerRequest = state;
    const original = window.fetch.bind(window);
    window.fetch = (input, options) => {
      if (String(input) !== target || !state.hold) return original(input, options);
      state.started++;
      return new Promise<Response>((_, reject) => {
        const abort = () => {
          state.aborted++;
          reject(new DOMException('Aborted', 'AbortError'));
        };
        if (options?.signal?.aborted) abort();
        else options?.signal?.addEventListener('abort', abort, { once: true });
      });
    };
  }, url);
}

test.describe('Contact provider submission', () => {
  test.beforeEach(async ({ page }) => {
    // Fail closed: every provider request must be explicitly mocked by the test.
    await page.route(/^https:\/\//, (route) => route.abort());
    await mockTurnstile(page);
  });

  test('email-only enquiry sends JSON metadata and resets only after acceptance', async ({ page }) => {
    const payloads = await captureFormspark(page);
    await openContactPage(page);
    const requests: { contentType?: string; accept?: string }[] = [];
    page.on('request', (request) => {
      if (request.url() === CONTACT_SUBMISSION.formsparkUrl) {
        requests.push({ contentType: request.headers()['content-type'], accept: request.headers().accept });
      }
    });

    await sendEnquiry(page);
    await expect(page.locator('[data-form-status]')).toHaveAttribute('data-state', 'success');
    expect(payloads).toEqual([{
      email: 'anna@example.com',
      'Wiadomość': MESSAGE_FALLBACK,
      'cf-turnstile-response': 'test-token-1',
      _language: 'pl',
      _email: { subject: 'Zapytanie o tort - nulo.cake' },
    }]);
    expect(requests).toEqual([{ contentType: 'application/json', accept: 'application/json' }]);
    await expect(page.getByLabel('E-mail', { exact: true })).toHaveValue('');
    await expect(page.locator('[data-email-label]')).toHaveText('');
    await expect(page.locator('[data-contact-form]')).not.toHaveAttribute('aria-busy');
    await expect(page.getByRole('button', { name: 'Wyślij wiadomość' })).toBeEnabled();
  });

  test('blank and invalid emails do not upload or submit', async ({ page }) => {
    const payloads = await captureFormspark(page);
    const uploads = await captureUploads(page);
    const challengeRequests: string[] = [];
    page.on('request', (request) => {
      if (request.url() === turnstileUrl) challengeRequests.push(request.url());
    });
    await openContactPage(page);
    await selectImages(page, [image()]);
    await page.getByRole('button', { name: 'Wyślij wiadomość' }).click();
    await expect(page.getByLabel('E-mail', { exact: true })).toBeFocused();
    await page.getByLabel('E-mail', { exact: true }).fill('anna@');
    await page.getByRole('button', { name: 'Wyślij wiadomość' }).click();
    await expect(page.getByLabel('E-mail', { exact: true })).toHaveAttribute('aria-invalid', 'true');
    expect(payloads).toEqual([]);
    expect(uploads).toEqual([]);
    expect(challengeRequests).toEqual([]);
  });

  test('Formspark waits for the interactive Turnstile challenge on small screens', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await mockTurnstile(page, true);
    const payloads = await captureFormspark(page);
    await openContactPage(page);
    await sendEnquiry(page);

    const challenge = page.getByRole('button', { name: 'Verify test challenge' });
    await expect(challenge).toHaveAttribute('data-sitekey', CONTACT_SUBMISSION.turnstileSiteKey);
    await expect(challenge).toHaveAttribute('data-size', 'compact');
    await expect(page.locator('[data-form-status]')).toHaveText('Weryfikacja antyspamowa...');
    expect(payloads).toEqual([]);

    await challenge.click();
    await expect(page.locator('[data-form-status]')).toHaveAttribute('data-state', 'success');
    await expect(challenge).toHaveCount(0);
    expect(payloads[0]['cf-turnstile-response']).toBe('test-token-1');
  });

  test('Turnstile script failure preserves the draft and allows retry', async ({ page }) => {
    const payloads = await captureFormspark(page);
    await page.route(turnstileUrl, (route) => route.abort('failed'));
    await openContactPage(page);
    await page.locator('#contact-message').fill('Proszę o poradę.');
    await sendEnquiry(page);

    const status = page.locator('[data-form-status]');
    await expect(status).toHaveAttribute('data-state', 'error');
    await expect(status).toContainText('weryfikacji antyspamowej');
    await expect(page.locator('#contact-message')).toHaveValue('Proszę o poradę.');
    expect(payloads).toEqual([]);

    await mockTurnstile(page);
    await page.getByRole('button', { name: 'Wyślij wiadomość' }).click();
    await expect(status).toHaveAttribute('data-state', 'success');
    expect(payloads).toHaveLength(1);
  });

  test('an unanswered Turnstile challenge times out without posting or clearing the draft', async ({ page }) => {
    await mockTurnstile(page, true);
    const payloads = await captureFormspark(page);
    await openContactPage(page);
    await page.clock.install();
    await sendEnquiry(page);

    const challenge = page.getByRole('button', { name: 'Verify test challenge' });
    await expect(challenge).toBeVisible();
    await page.clock.fastForward(120_001);
    await expect(challenge).toHaveCount(0);
    await expect(page.locator('[data-form-status]')).toHaveAttribute('data-state', 'error');
    await expect(page.getByLabel('E-mail', { exact: true })).toHaveValue('anna@example.com');
    await expect(page.getByRole('button', { name: 'Wyślij wiadomość' })).toBeEnabled();
    expect(payloads).toEqual([]);
  });

  test('images upload before the structured enquiry and success clears all draft state', async ({ page }) => {
    const payloads = await captureFormspark(page);
    const uploads = await captureUploads(page);
    await openContactPage(page);
    await page.locator('#contact-message').fill('  Tort z motywem lasu\nBez orzechów  ');
    await page.locator('#contact-date').fill('2030/05/20');
    await page.locator('#contact-people').fill('25');
    await page.locator('.flavor-summary').click();
    await page.getByRole('radio', { name: CAKE_FLAVORS[1].name }).click();
    await selectImages(page, [image()]);
    expect(uploads).toHaveLength(0);
    await page.locator('a[data-channel="instagram"]').click();
    await expect(page.locator('[data-handoff]')).toBeVisible();

    const order: string[] = [];
    page.on('request', (request) => {
      if ([uploadUrl, CONTACT_SUBMISSION.formsparkUrl].includes(request.url())) order.push(request.url());
    });
    await sendEnquiry(page);
    await expect(page.locator('[data-form-status]')).toHaveAttribute('data-state', 'success');
    expect(order).toEqual([uploadUrl, CONTACT_SUBMISSION.formsparkUrl]);
    expect(uploads[0]).toContain('name="upload_preset"');
    expect(uploads[0]).toContain(CONTACT_SUBMISSION.cloudinaryUploadPreset);
    expect(uploads[0]).toContain('name="file"; filename="inspiration.png"');
    expect(payloads).toEqual([{
      email: 'anna@example.com',
      'Wiadomość': 'Tort z motywem lasu\nBez orzechów',
      Termin: '2030/05/20',
      'Liczba osób': '25',
      'Smak tortu': CAKE_FLAVORS[1].name,
      Inspiracje: [uploadedImageUrl],
      'cf-turnstile-response': 'test-token-1',
      _language: 'pl',
      _email: { subject: 'Zapytanie o tort - nulo.cake' },
    }]);
    await expect(page.locator('#contact-message')).toHaveValue('');
    await expect(page.locator('#contact-date')).toHaveValue('');
    await expect(page.locator('#contact-people')).toHaveValue('');
    await expect(page.locator('[data-image-list] li')).toHaveCount(0);
    await expect(page.locator('[data-images-note]')).toBeHidden();
    await expect(page.locator('.flavor-summary')).toHaveText('Smak tortu — opcjonalnie', { useInnerText: true });
    await expect(page.getByRole('button', { name: 'Wyczyść wybrany smak' })).toBeHidden();
    await expect(page.locator('[data-handoff]')).toBeHidden();
    await expect(page.locator('[data-handoff-preview]')).toHaveValue('');
    await expect(page.locator('input[name="flavor"]:checked')).toHaveCount(0);
    await expect(page.locator('input[name="flavor"]:disabled')).toHaveCount(0);
  });

  test('invalid optional email details are omitted and whitespace uses the fallback', async ({ page }) => {
    const payloads = await captureFormspark(page);
    await openContactPage(page);
    await page.locator('#contact-message').fill('  \n  ');
    await page.locator('#contact-date').fill('2030/02/31');
    await page.locator('#contact-people').fill('0');

    await sendEnquiry(page);
    await expect(page.locator('[data-form-status]')).toHaveAttribute('data-state', 'success');
    expect(payloads).toEqual([{
      email: 'anna@example.com',
      'Wiadomość': MESSAGE_FALLBACK,
      'cf-turnstile-response': 'test-token-1',
      _language: 'pl',
      _email: { subject: 'Zapytanie o tort - nulo.cake' },
    }]);
  });

  test('busy state prevents duplicate submissions and preserves progress feedback', async ({ page }) => {
    await openContactPage(page);
    await holdProviderFetch(page, CONTACT_SUBMISSION.formsparkUrl);
    await sendEnquiry(page);
    await expect(page.locator('[data-contact-form]')).toHaveAttribute('aria-busy', 'true');
    await expect(page.getByLabel('E-mail', { exact: true })).toHaveValue('anna@example.com');
    await expect(page.getByLabel('E-mail', { exact: true })).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Wyślij wiadomość' })).toBeDisabled();
    await expect(page.locator('a[data-channel="whatsapp"]')).toBeEnabled();
    await page.waitForFunction(() => (window as any).__providerRequest.started === 1);
    await page.locator('[data-contact-form]').evaluate((form) => {
      form.dispatchEvent(new Event('submit', { cancelable: true }));
      form.dispatchEvent(new Event('input', { bubbles: true }));
    });
    expect(await page.evaluate(() => (window as any).__providerRequest.started)).toBe(1);
    await expect(page.locator('[data-form-status]')).toHaveText('Wysyłanie wiadomości...');
  });

  test('image format and size errors preserve already selected images', async ({ page }) => {
    const uploads = await captureUploads(page);
    await openContactPage(page);
    await selectImages(page, [image()]);
    await selectImages(page, [{ name: 'drawing.svg', type: 'image/svg+xml' }]);
    await expect(page.locator('[data-image-error]')).toContainText('JPEG, PNG lub WebP');
    await expect(page.locator('[data-image-list] li')).toHaveCount(1);

    await selectImages(page, [{
      ...image('large.png'),
      size: CONTACT_IMAGES.maxFileBytes + 1,
    }]);
    await expect(page.locator('[data-image-error]')).toContainText('maksymalnie 10 MB');
    await expect(page.locator('[data-image-list] li')).toHaveCount(1);
    expect(uploads).toEqual([]);
    await page.getByRole('button', { name: 'Usuń inspiration.png' }).click();
    await expect(page.locator('[data-image-error]')).toHaveText('');
  });

  for (const width of [375, 1280]) {
    test(`image panel scrolls above the actions only after three files at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await openContactPage(page);
      const list = page.locator('[data-image-list]');
      const trigger = page.getByRole('button', { name: 'Dodaj zdjęcie inspiracji' });

      await expect(list).toBeHidden();
      await selectImages(page, [image('1.png'), image('2.png'), image('3.png')]);
      await expect(list.locator('li')).toHaveCount(3);
      await expect(list.locator('li').first()).toHaveCSS('height', '36px');
      await expect(list).not.toHaveAttribute('tabindex');
      expect(await list.evaluate((element) => element.scrollHeight - element.clientHeight)).toBe(0);
      const listBox = await list.boundingBox();
      const triggerBox = await trigger.boundingBox();
      const panelBox = await page.locator('.image-panel').boundingBox();
      const actionsBox = await page.locator('.contact-actions').boundingBox();
      const formGap = await page.locator('[data-contact-form]').evaluate((form) => parseFloat(getComputedStyle(form).rowGap));
      expect(listBox).not.toBeNull();
      expect(triggerBox).not.toBeNull();
      expect(panelBox).not.toBeNull();
      expect(actionsBox).not.toBeNull();
      expect(listBox!.y + listBox!.height).toBeLessThanOrEqual(triggerBox!.y);
      expect(Math.abs(actionsBox!.y - (panelBox!.y + panelBox!.height) - formGap)).toBeLessThan(1);

      await selectImages(page, [image('4.png'), image('5.png')]);
      await expect(list.locator('li')).toHaveCount(5);
      await expect(list).toHaveAttribute('tabindex', '0');
      await expect(list).toHaveCSS('overflow-y', 'auto');
      expect(await list.evaluate((element) => element.scrollHeight)).toBeGreaterThan(
        await list.evaluate((element) => element.clientHeight),
      );
      await list.focus();
      await page.keyboard.press('End');
      await expect.poll(() => list.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);

      await page.getByRole('button', { name: 'Usuń 5.png' }).click();
      await expect(list.locator('li')).toHaveCount(4);
      await expect(list).toHaveAttribute('tabindex', '0');
      expect(await list.evaluate((element) => element.scrollHeight)).toBeGreaterThan(
        await list.evaluate((element) => element.clientHeight),
      );
      await page.getByRole('button', { name: 'Usuń 4.png' }).click();
      await expect(list.locator('li')).toHaveCount(3);
      await expect(list).not.toHaveAttribute('tabindex');
      expect(await list.evaluate((element) => element.scrollHeight - element.clientHeight)).toBe(0);
    });
  }

  test('selection count and duplicate detection apply across file picker uses', async ({ page }) => {
    await openContactPage(page);
    const input = page.locator('[data-image-input]');
    await input.setInputFiles('src/assets/gallery/1-1.jpeg');
    await input.setInputFiles('src/assets/gallery/1-1.jpeg');
    await expect(page.locator('[data-image-list] li')).toHaveCount(1);
    await selectImages(page, Array.from({ length: CONTACT_IMAGES.maxCount - 1 }, (_, index) => image(`${index}.png`)));
    await expect(page.locator('[data-image-list] li')).toHaveCount(CONTACT_IMAGES.maxCount);
    await selectImages(page, [image('extra.png')]);
    await expect(page.locator('[data-image-error]')).toContainText(`maksymalnie ${CONTACT_IMAGES.maxCount}`);
    await expect(page.locator('[data-image-list] li')).toHaveCount(CONTACT_IMAGES.maxCount);
    await page.getByRole('button', { name: 'Usuń 1-1.jpeg' }).click();
    await selectImages(page, [image('extra.png')]);
    await expect(page.locator('[data-image-error]')).toHaveText('');
    await expect(page.locator('[data-image-list] li')).toHaveCount(CONTACT_IMAGES.maxCount);
  });

  for (const failure of [
    { name: 'HTTP error', status: 400, body: '{}' },
    { name: 'missing URL', status: 200, body: '{}' },
    { name: 'non-HTTPS URL', status: 200, body: '{"secure_url":"http://example.com/image.png"}' },
    { name: 'invalid JSON', status: 200, body: 'not JSON' },
  ]) {
    test(`Cloudinary ${failure.name} blocks Formspark without losing the draft`, async ({ page }) => {
      const payloads = await captureFormspark(page);
      await page.route(uploadUrl, (route) => route.fulfill({
        status: failure.status, headers: corsHeaders, contentType: 'application/json', body: failure.body,
      }));
      await openContactPage(page);
      await selectImages(page, [image()]);
      await sendEnquiry(page);
      await expect(page.locator('[data-form-status]')).toHaveAttribute('data-state', 'error');
      await expect(page.locator('[data-form-status]')).toContainText('przesłać zdjęć');
      await expect(page.getByLabel('E-mail', { exact: true })).toHaveValue('anna@example.com');
      await expect(page.getByLabel('E-mail', { exact: true })).toBeEnabled();
      await expect(page.locator('[data-image-list] li')).toHaveCount(1);
      expect(payloads).toEqual([]);
    });
  }

  for (const status of [402, 403, 500]) {
    test(`Formspark HTTP ${status} is not reported as success`, async ({ page }) => {
      const payloads = await captureFormspark(page, status);
      await openContactPage(page);
      await page.locator('#contact-message').fill('Proszę o poradę.');
      await sendEnquiry(page);
      await expect(page.locator('[data-form-status]')).toHaveAttribute('data-state', 'error');
      await expect(page.locator('#contact-message')).toHaveValue('Proszę o poradę.');
      await expect(page.getByLabel('E-mail', { exact: true })).toBeEnabled();
      expect(payloads).toHaveLength(1);
    });
  }

  test('Formspark retry reuses uploads and removed images are not sent', async ({ page }) => {
    const uploads = await captureUploads(page);
    const payloads = await captureFormspark(page, 500);
    await openContactPage(page);
    await selectImages(page, [image('keep.png'), image('remove.png')]);
    await sendEnquiry(page);
    await expect(page.locator('[data-form-status]')).toHaveAttribute('data-state', 'error');
    expect(uploads).toHaveLength(2);
    expect(payloads).toHaveLength(1);
    expect(payloads[0]['cf-turnstile-response']).toBe('test-token-1');
    await page.getByRole('button', { name: 'Usuń remove.png' }).click();
    const retryPayloads = await captureFormspark(page);
    await page.getByRole('button', { name: 'Wyślij wiadomość' }).click();
    await expect(page.locator('[data-form-status]')).toHaveAttribute('data-state', 'success');
    expect(uploads).toHaveLength(2);
    expect(retryPayloads[0].Inspiracje).toEqual([uploadedImageUrl]);
    expect(retryPayloads[0]['cf-turnstile-response']).toBe('test-token-2');
  });

  test('retry after a partial upload failure preserves earlier successful uploads', async ({ page }) => {
    const payloads = await captureFormspark(page);
    let attempts = 0;
    await page.route(uploadUrl, async (route) => {
      attempts++;
      await route.fulfill({
        status: attempts === 2 ? 500 : 200, headers: corsHeaders,
        json: { secure_url: `${uploadedImageUrl}?attempt=${attempts}` },
      });
    });
    await openContactPage(page);
    await selectImages(page, [image('first.png'), image('second.png')]);
    await sendEnquiry(page);
    await expect(page.locator('[data-form-status]')).toHaveAttribute('data-state', 'error');
    expect(attempts).toBe(2);
    expect(payloads).toEqual([]);
    await page.getByRole('button', { name: 'Wyślij wiadomość' }).click();
    await expect(page.locator('[data-form-status]')).toHaveAttribute('data-state', 'success');
    expect(attempts).toBe(3);
    expect(payloads[0].Inspiracje).toEqual([`${uploadedImageUrl}?attempt=1`, `${uploadedImageUrl}?attempt=3`]);
  });

  for (const stage of ['upload', 'submission'] as const) {
    test(`${stage} network failure restores the form`, async ({ page }) => {
      const payloads = await captureFormspark(page);
      const target = stage === 'upload' ? uploadUrl : CONTACT_SUBMISSION.formsparkUrl;
      await page.route(target, (route) => route.abort('failed'));
      await openContactPage(page);
      if (stage === 'upload') await selectImages(page, [image()]);
      await sendEnquiry(page);
      await expect(page.locator('[data-form-status]')).toHaveAttribute('data-state', 'error');
      await expect(page.getByLabel('E-mail', { exact: true })).toHaveValue('anna@example.com');
      await expect(page.getByRole('button', { name: 'Wyślij wiadomość' })).toBeEnabled();
      expect(payloads).toEqual([]);
    });

    test(`${stage} timeout aborts the request and preserves the draft`, async ({ page }) => {
      await openContactPage(page);
      await page.clock.install();
      await holdProviderFetch(page, stage === 'upload' ? uploadUrl : CONTACT_SUBMISSION.formsparkUrl);
      if (stage === 'upload') await selectImages(page, [image()]);
      await sendEnquiry(page);
      await expect(page.locator('[data-contact-form]')).toHaveAttribute('aria-busy', 'true');
      await page.waitForFunction(() => (window as any).__providerRequest.started === 1);
      await page.clock.fastForward(CONTACT_SUBMISSION.requestTimeoutMs + 1);
      await expect(page.locator('[data-form-status]')).toHaveAttribute('data-state', 'error');
      expect(await page.evaluate(() => (window as any).__providerRequest.aborted)).toBe(1);
      await expect(page.getByLabel('E-mail', { exact: true })).toHaveValue('anna@example.com');
      await expect(page.getByLabel('E-mail', { exact: true })).toBeEnabled();
    });

    test(`navigation aborts ${stage} and the form submits once after returning`, async ({ page }) => {
      const payloads = await captureFormspark(page);
      await openContactPage(page);
      await holdProviderFetch(page, stage === 'upload' ? uploadUrl : CONTACT_SUBMISSION.formsparkUrl);
      if (stage === 'upload') await selectImages(page, [image()]);
      await sendEnquiry(page);
      await expect(page.locator('[data-contact-form]')).toHaveAttribute('aria-busy', 'true');
      await page.waitForFunction(() => (window as any).__providerRequest.started === 1);
      await page.click(navLinkSelector('oferta'));
      await page.waitForURL('**/oferta');
      await waitForHydration(page);
      expect(await page.evaluate(() => (window as any).__providerRequest.aborted)).toBe(1);
      expect(payloads).toEqual([]);
      await page.evaluate(() => { (window as any).__providerRequest.hold = false; });
      await page.click(navLinkSelector('kontakt'));
      await page.waitForURL('**/kontakt');
      await waitForHydration(page);
      await expect(page.locator('[data-image-list] li')).toHaveCount(0);
      await sendEnquiry(page);
      await expect(page.locator('[data-form-status]')).toHaveAttribute('data-state', 'success');
      expect(payloads).toHaveLength(1);
    });
  }
});
