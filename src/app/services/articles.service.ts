import { Injectable, signal } from '@angular/core';
import rawArticlesData from '../../content/articles.json';
import { ArticleBlock, ArticleItem, ArticleRaw } from '../models/article.model';

const WORDS_PER_MINUTE = 200;

@Injectable({
  providedIn: 'root',
})
export class ArticlesService {
  private readonly rawArticles: ArticleRaw[] = rawArticlesData as ArticleRaw[];

  readonly articles = signal<ArticleItem[]>(this.processArticles());

  processArticles(items: ArticleRaw[] = this.rawArticles): ArticleItem[] {
    return items
      .filter((item) => !item.draft)
      .map((item) => ({
        ...item,
        readingTimeMinutes:
          typeof item.readingTimeMinutes === 'number' && item.readingTimeMinutes > 0
            ? item.readingTimeMinutes
            : this.estimateReadingTime(item.content),
      }))
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  }

  getBySlug(slug: string): ArticleItem | null {
    return this.articles().find((article) => article.slug === slug) ?? null;
  }

  private estimateReadingTime(blocks: ArticleBlock[]): number {
    let words = 0;
    for (const block of blocks) {
      if (block.type === 'paragraph' || block.type === 'heading' || block.type === 'quote') {
        words += this.countWords(block.text);
      } else if (block.type === 'list') {
        for (const item of block.items) {
          words += this.countWords(item);
        }
      } else if (block.type === 'code') {
        words += Math.ceil(this.countWords(block.code) * 0.5);
      }
    }

    return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
  }

  private countWords(text: string): number {
    const trimmed = text.trim();
    if (!trimmed) {
      return 0;
    }
    return trimmed.split(/\s+/).length;
  }
}
