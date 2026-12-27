export type ArticleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'code'; language?: string; code: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string };

export interface ArticleRaw {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  language: 'pt' | 'en';
  tags: string[];
  readingTimeMinutes?: number;
  draft?: boolean;
  content: ArticleBlock[];
}

export interface ArticleItem extends ArticleRaw {
  readingTimeMinutes: number;
}
