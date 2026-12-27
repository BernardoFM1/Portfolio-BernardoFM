import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ArticlesPage } from './articles';
import { ArticleItem } from '../../models/article.model';
import { ArticlesService } from '../../services/articles.service';
import { TranslationService } from '../../services/translation.service';

describe('ArticlesPage', () => {
  let fixture: ComponentFixture<ArticlesPage>;
  let i18n: TranslationService;
  let articlesSignal = signal<ArticleItem[]>([]);

  beforeEach(async () => {
    articlesSignal = signal<ArticleItem[]>([]);

    await TestBed.configureTestingModule({
      imports: [ArticlesPage],
      providers: [
        provideRouter([]),
        {
          provide: ArticlesService,
          useValue: {
            articles: articlesSignal,
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ArticlesPage);
    i18n = TestBed.inject(TranslationService);
    i18n.setLang('pt');
    fixture.detectChanges();
  });

  it('should display page title and empty state when no articles are published', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.page-title')?.textContent?.trim()).toBe('Artigos');
    expect(el.querySelector('.articles-empty')).toBeTruthy();
    expect(el.querySelector('.empty-title')?.textContent?.trim()).toBe('Em breve');

    i18n.setLang('en');
    fixture.detectChanges();
    expect(el.querySelector('.page-title')?.textContent?.trim()).toBe('Articles');
    expect(el.querySelector('.empty-title')?.textContent?.trim()).toBe('Coming soon');
  });

  it('should render articles list and language notice when articles exist', () => {
    articlesSignal.set([
      {
        slug: 'boas-praticas-aspnet',
        title: 'Boas práticas em ASP.NET Core',
        summary: 'Notas sobre organização de APIs.',
        publishedAt: '2026-12-01',
        language: 'pt',
        tags: ['C#', 'ASP.NET Core'],
        readingTimeMinutes: 4,
        content: [{ type: 'paragraph', text: 'Texto.' }],
      },
    ]);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.articles-empty')).toBeNull();
    expect(el.querySelector('.article-title-link')?.textContent?.trim()).toBe(
      'Boas práticas em ASP.NET Core',
    );
    expect(el.querySelector('.lang-notice')).toBeNull();

    i18n.setLang('en');
    fixture.detectChanges();
    expect(el.querySelector('.lang-notice')?.textContent?.trim()).toBe('Content in Portuguese');
  });
});
