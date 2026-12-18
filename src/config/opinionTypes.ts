export const OpinionSource = {
  Google: 'google',
  Facebook: 'facebook',
} as const;

export type OpinionSource = typeof OpinionSource[keyof typeof OpinionSource];

export type StarRating = 1 | 2 | 3 | 4 | 5;

export type Opinion = {
  name: string | null;
  text: string | null;
} & (
  | { source: typeof OpinionSource.Google; score: StarRating | null }
  | { source: typeof OpinionSource.Facebook; score: StarRating | 'recommended' | 'not-recommended' | null }
);

export function isStarRating(value: unknown): value is StarRating {
  return value === 1 || value === 2 || value === 3 || value === 4 || value === 5;
}
