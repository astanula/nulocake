import { isStarRating, OpinionSource } from '../../src/config/opinionTypes.ts';
import type { Opinion, StarRating } from '../../src/config/opinionTypes.ts';

type JsonObject = Record<string, unknown>;

const googleStars: Record<string, StarRating | undefined> = {
  ONE: 1,
  TWO: 2,
  THREE: 3,
  FOUR: 4,
  FIVE: 5,
};

function isObject(value: unknown): value is JsonObject {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function optionalText(value: unknown): string | null {
  return typeof value === 'string' && value.trim() ? value : null;
}

function requiredEnv(env: NodeJS.ProcessEnv, key: string, pattern?: RegExp): string {
  const value = env[key]?.trim();
  if (!value) throw new Error(`Set ${key} in .env.`);
  if (pattern && !pattern.test(value)) throw new Error(`Invalid format for ${key}.`);
  return value;
}

function reviewRows(value: unknown, source: string): JsonObject[] {
  if (!Array.isArray(value) || !value.every(isObject)) {
    throw new Error(`${source} returned an invalid reviews list.`);
  }
  return value;
}

function nextPageToken(seen: Set<string>, token: unknown, source: string): string | undefined {
  if (token === undefined || token === '') return undefined;
  if (typeof token !== 'string' || seen.has(token)) {
    throw new Error(`${source} returned an invalid or repeated pagination token.`);
  }
  seen.add(token);
  return token;
}

async function requestObject(
  request: typeof fetch, url: string | URL, operation: string, init: RequestInit,
): Promise<JsonObject> {
  let response: Response;
  try {
    response = await request(url, { ...init, redirect: 'error', signal: AbortSignal.timeout(15_000) });
  } catch {
    throw new Error(`${operation} could not reach the provider. Check your connection and retry.`);
  }
  const result: unknown = await response.json().catch(() => undefined);
  const error = isObject(result) ? result.error : undefined;
  if (!response.ok || error !== undefined) {
    if (operation === 'Facebook reviews' && isObject(error)) {
      if (error.code === 12) throw new Error('Meta reports that the Facebook ratings endpoint is deprecated for this API version.');
      if (error.code === 190) throw new Error('Meta rejected the Page access token. Check whether it is valid and unexpired.');
      if (error.code === 200 || error.code === 283) {
        throw new Error('Meta denied access to Page recommendations. Check Page tasks and pages_read_user_content.');
      }
    }
    if (operation === 'Google OAuth' && error === 'invalid_grant') {
      throw new Error('Google rejected the refresh token. Reauthorize with the configured client and business.manage scope.');
    }
    throw new Error(`${operation} failed (HTTP ${response.status}). Check API access, IDs, and credentials.`);
  }
  if (!isObject(result)) throw new Error(`${operation} returned an invalid JSON response.`);
  return result;
}

async function fetchGoogle(env: NodeJS.ProcessEnv, request: typeof fetch): Promise<Opinion[]> {
  const account = requiredEnv(env, 'GOOGLE_BUSINESS_ACCOUNT_ID', /^\d+$/);
  const location = requiredEnv(env, 'GOOGLE_BUSINESS_LOCATION_ID', /^\d+$/);
  const tokenResponse = await requestObject(request, 'https://oauth2.googleapis.com/token', 'Google OAuth', {
    method: 'POST',
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      client_id: requiredEnv(env, 'GOOGLE_OAUTH_CLIENT_ID'),
      client_secret: requiredEnv(env, 'GOOGLE_OAUTH_CLIENT_SECRET'),
      refresh_token: requiredEnv(env, 'GOOGLE_OAUTH_REFRESH_TOKEN'),
    }),
  });
  const accessToken = optionalText(tokenResponse.access_token);
  if (!accessToken) throw new Error('Google OAuth returned no access token.');

  const url = new URL(`https://mybusiness.googleapis.com/v4/accounts/${account}/locations/${location}/reviews`);
  url.searchParams.set('pageSize', '50');
  const opinions: Opinion[] = [];
  const seen = new Set<string>();
  let totalReviewCount: number | undefined;
  let token: string | undefined;
  do {
    if (token) url.searchParams.set('pageToken', token);
    const page = await requestObject(request, url, 'Google reviews', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (typeof page.totalReviewCount === 'number') totalReviewCount = page.totalReviewCount;
    for (const review of reviewRows(page.reviews === undefined ? [] : page.reviews, 'Google')) {
      const reviewer = isObject(review.reviewer) ? review.reviewer : undefined;
      const stars = typeof review.starRating === 'string' && Object.hasOwn(googleStars, review.starRating)
        ? googleStars[review.starRating] ?? null
        : null;
      opinions.push({
        name: reviewer?.isAnonymous === true ? null : optionalText(reviewer?.displayName),
        text: optionalText(review.comment),
        source: OpinionSource.Google,
        score: stars,
      });
    }
    token = nextPageToken(seen, page.nextPageToken, 'Google');
  } while (token);
  if (totalReviewCount !== undefined && opinions.length !== totalReviewCount) {
    throw new Error(`Google returned ${opinions.length} reviews but reported ${totalReviewCount}. Retry before using this result.`);
  }
  return opinions;
}

async function fetchFacebook(env: NodeJS.ProcessEnv, request: typeof fetch): Promise<Opinion[]> {
  const pageId = requiredEnv(env, 'FACEBOOK_PAGE_ID', /^\d+$/);
  const accessToken = requiredEnv(env, 'FACEBOOK_PAGE_ACCESS_TOKEN');
  const version = requiredEnv(env, 'FACEBOOK_GRAPH_API_VERSION', /^v\d+\.0$/);
  if (Number(version.slice(1, -2)) < 22) throw new Error('Use a current Facebook Graph API version, not v21 or older.');

  const url = new URL(`https://graph.facebook.com/${version}/${pageId}/ratings`);
  url.searchParams.set('fields', 'reviewer{name},review_text,recommendation_type,rating');
  url.searchParams.set('limit', '50');
  const opinions: Opinion[] = [];
  const seen = new Set<string>();
  let cursor: string | undefined;
  do {
    if (cursor) url.searchParams.set('after', cursor);
    const page = await requestObject(request, url, 'Facebook reviews', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    for (const review of reviewRows(page.data, 'Facebook')) {
      const reviewer = isObject(review.reviewer) ? review.reviewer : undefined;
      const type = review.recommendation_type;
      const score = type === 'positive' ? 'recommended'
        : type === 'negative' ? 'not-recommended'
          : isStarRating(review.rating) ? review.rating : null;
      opinions.push({
        name: optionalText(reviewer?.name),
        text: optionalText(review.review_text),
        source: OpinionSource.Facebook,
        score,
      });
    }
    cursor = undefined;
    const paging = isObject(page.paging) ? page.paging : undefined;
    if (paging?.next) {
      // Reuse only the cursor: Meta's next URL can contain a Page access token.
      const cursors = isObject(paging.cursors) ? paging.cursors : undefined;
      cursor = nextPageToken(seen, cursors?.after, 'Facebook');
      if (!cursor) throw new Error('Facebook indicated there is another page but did not return a cursor.');
    }
  } while (cursor);
  return opinions;
}

export function fetchOpinions(
  source: OpinionSource, env = process.env, request = globalThis.fetch,
): Promise<Opinion[]> {
  return source === OpinionSource.Google ? fetchGoogle(env, request) : fetchFacebook(env, request);
}
