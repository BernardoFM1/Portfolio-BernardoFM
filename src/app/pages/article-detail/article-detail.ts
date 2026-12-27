import { DOCUMENT } from '@angular/common';
import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ArticlesService } from '../../services/articles.service';
import { TranslationService } from '../../services/translation.service';
import { formatIsoDate } from '../../utils/date-formatter';

const DEFAULT_TITLE = 'Bernardo Fernando — Portfólio';

@Component({
  selector: 'app-article-detail-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './article-detail.html',
  styleUrl: './article-detail.css',
})
export class ArticleDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly articlesService = inject(ArticlesService);
  private readonly document = inject(DOCUMENT);
  protected readonly i18n = inject(TranslationService);

  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')),
    { initialValue: '' },
  );

  readonly article = computed(() => this.articlesService.getBySlug(this.slug()));

  readonly formattedDate = computed(() => {
    const current = this.article();
    if (!current) {
      return '';
    }
    return formatIsoDate(current.publishedAt, this.i18n.currentLang(), 'full');
  });

  readonly languageNotice = computed(() => {
    const current = this.article();
    const lang = this.i18n.currentLang();
    if (!current || current.language === lang) {
      return null;
    }
    return current.language === 'pt'
      ? this.i18n.t().articles.ptNotice
      : this.i18n.t().articles.enNotice;
  });

  constructor() {
    effect(() => {
      const current = this.article();
      const defaultTitle =
        this.i18n.currentLang() === 'en'
          ? 'Bernardo Fernando — Portfolio'
          : DEFAULT_TITLE;
      if (this.document) {
        this.document.title = current ? `${current.title} — Bernardo Fernando` : defaultTitle;
      }
    });
  }
}
