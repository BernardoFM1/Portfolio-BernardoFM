import { TestBed } from '@angular/core/testing';
import { ArticlesService } from './articles.service';
import { ArticleRaw } from '../models/article.model';

describe('ArticlesService', () => {
  let service: ArticlesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ArticlesService);
  });

  it('should filter out drafts and sort newest first', () => {
    const raw: ArticleRaw[] = [
      {
        slug: 'older',
        title: 'Artigo Antigo',
        summary: 'Resumo antigo',
        publishedAt: '2026-08-01',
        language: 'pt',
        tags: ['C#'],
        content: [{ type: 'paragraph', text: 'Texto curto.' }],
      },
      {
        slug: 'draft-item',
        title: 'Rascunho',
        summary: 'Não publicado',
        publishedAt: '2026-12-01',
        language: 'pt',
        tags: ['ASP.NET Core'],
        draft: true,
        content: [{ type: 'paragraph', text: 'Em rascunho.' }],
      },
      {
        slug: 'newer',
        title: 'Artigo Recente',
        summary: 'Resumo recente',
        publishedAt: '2026-11-15',
        language: 'pt',
        tags: ['SQL'],
        readingTimeMinutes: 5,
        content: [{ type: 'paragraph', text: 'Conteúdo.' }],
      },
    ];

    const processed = service.processArticles(raw);
    expect(processed.map((item) => item.slug)).toEqual(['newer', 'older']);
    expect(processed[0].readingTimeMinutes).toBe(5);
    expect(processed[1].readingTimeMinutes).toBe(1);
  });

  it('should find published article by slug and return null for unknown slug', () => {
    service.articles.set(
      service.processArticles([
        {
          slug: 'ef-core-queries',
          title: 'Consultas no EF Core',
          summary: 'Notas sobre desempenho.',
          publishedAt: '2026-11-10',
          language: 'pt',
          tags: ['C#', 'EF Core'],
          content: [{ type: 'paragraph', text: 'Exemplo prático.' }],
        },
      ]),
    );

    expect(service.getBySlug('ef-core-queries')?.title).toBe('Consultas no EF Core');
    expect(service.getBySlug('inexistente')).toBeNull();
  });
});
