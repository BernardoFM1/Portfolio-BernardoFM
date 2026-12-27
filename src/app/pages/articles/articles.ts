import { DOCUMENT } from '@angular/common';
import { Component, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArticleItem } from '../../models/article.model';
import { ArticlesService } from '../../services/articles.service';
import { TranslationService } from '../../services/translation.service';
import { formatIsoDate } from '../../utils/date-formatter';

@Component({
  selector: 'app-articles-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './articles.html',
  styleUrl: './articles.css',
})
export class ArticlesPage {
  private readonly document = inject(DOCUMENT);
  protected readonly articlesService = inject(ArticlesService);
  protected readonly i18n = inject(TranslationService);

  readonly articles = this.articlesService.articles;
  readonly githubUrl = input<string>('https://github.com/BernardoFM1');

  constructor() {
    effect(() => {
      if (this.document) {
        this.document.title =
          this.i18n.currentLang() === 'en'
            ? 'Articles — Bernardo Fernando'
            : 'Artigos — Bernardo Fernando';
      }
    });
  }

  formatPublished(isoDate: string): string {
    return formatIsoDate(isoDate, this.i18n.currentLang(), 'full');
  }

  languageNotice(article: ArticleItem): string | null {
    const current = this.i18n.currentLang();
    if (article.language === current) {
      return null;
    }
    return article.language === 'pt'
      ? this.i18n.t().articles.ptNotice
      : this.i18n.t().articles.enNotice;
  }
}
