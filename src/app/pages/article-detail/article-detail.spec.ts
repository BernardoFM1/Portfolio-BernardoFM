import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { ArticleDetailPage } from './article-detail';
import { ArticleItem } from '../../models/article.model';
import { ArticlesService } from '../../services/articles.service';
import { TranslationService } from '../../services/translation.service';

const sampleArticle: ArticleItem = {
  slug: 'pilha-dotnet',
  title: 'Estruturando APIs com ASP.NET Core',
  summary: 'Resumo prático de arquitetura.',
  publishedAt: '2026-12-05',
  language: 'pt',
  tags: ['C#', 'Backend'],
  readingTimeMinutes: 3,
  content: [
    { type: 'paragraph', text: 'Parágrafo de introdução.' },
    { type: 'heading', level: 2, text: 'Camadas' },
    { type: 'code', language: 'csharp', code: 'var builder = WebApplication.CreateBuilder(args);' },
    { type: 'list', items: ['Item A', 'Item B'] },
    { type: 'quote', text: 'Mantenha simples.' },
  ],
};

describe('ArticleDetailPage', () => {
  let fixture: ComponentFixture<ArticleDetailPage>;
  let paramMap$: BehaviorSubject<ReturnType<typeof convertToParamMap>>;
  let i18n: TranslationService;

  beforeEach(async () => {
    paramMap$ = new BehaviorSubject(convertToParamMap({ slug: 'pilha-dotnet' }));

    await TestBed.configureTestingModule({
      imports: [ArticleDetailPage],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: paramMap$.asObservable() },
        },
        {
          provide: ArticlesService,
          useValue: {
            getBySlug: (slug: string) => (slug === sampleArticle.slug ? sampleArticle : null),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ArticleDetailPage);
    i18n = TestBed.inject(TranslationService);
    i18n.setLang('pt');
    fixture.detectChanges();
  });

  it('should render article header and all structured content blocks', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.article-title')?.textContent?.trim()).toBe(sampleArticle.title);
    expect(el.querySelector('.body-paragraph')?.textContent?.trim()).toBe('Parágrafo de introdução.');
    expect(el.querySelector('.body-h2')?.textContent?.trim()).toBe('Camadas');
    expect(el.querySelector('.code-pre code')?.textContent?.trim()).toContain('WebApplication');
    expect(el.querySelectorAll('.body-list li').length).toBe(2);
    expect(el.querySelector('.body-quote')?.textContent?.trim()).toBe('Mantenha simples.');
  });

  it('should render not-found view when slug does not match any published article', () => {
    paramMap$.next(convertToParamMap({ slug: 'nao-existe' }));
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.article-not-found')).toBeTruthy();
    expect(el.querySelector('.not-found-title')?.textContent?.trim()).toBe('Artigo não encontrado');
  });
});
