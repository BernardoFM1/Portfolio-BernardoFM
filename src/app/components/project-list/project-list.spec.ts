import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectList } from './project-list';
import { ProjectItem } from '../../models/project.model';
import { TranslationService } from '../../services/translation.service';

const mockProjects: ProjectItem[] = [
  {
    slug: 'api-catalogo',
    title: 'API Catálogo',
    summary: 'API REST em C# e ASP.NET Core.',
    url: 'https://github.com/BernardoFM1/API_CATALOGO',
    languages: ['C#', 'SQL'],
    topics: ['aspnet-core', 'rest-api'],
    pushedAt: '2026-11-12T01:10:05Z',
  },
];

@Component({
  standalone: true,
  imports: [ProjectList],
  template: `<app-project-list [projects]="projects()" />`,
})
class TestHostComponent {
  projects = signal<ProjectItem[]>(mockProjects);
}

describe('ProjectList', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let i18n: TranslationService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    i18n = TestBed.inject(TranslationService);
    i18n.setLang('pt');
    fixture.detectChanges();
  });

  it('should render detailed project rows with languages, topics, and updated date', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.list-heading')?.textContent?.trim()).toBe('Todos os projetos');
    expect(el.querySelector('.ledger-title')?.textContent?.trim()).toBe('API Catálogo');

    const langTags = Array.from(el.querySelectorAll('.tag-lang')).map((n) => n.textContent?.trim());
    expect(langTags).toEqual(['C#', 'SQL']);

    const topicTags = Array.from(el.querySelectorAll('.tag-topic')).map((n) =>
      n.textContent?.trim(),
    );
    expect(topicTags).toEqual(['ASP.NET Core', 'REST API']);

    expect(el.querySelector('.meta-date time')?.textContent?.trim()).toContain('2026');
  });

  it('should display discreet Portuguese notice when site is in English', () => {
    i18n.setLang('en');
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.list-heading')?.textContent?.trim()).toBe('All projects');
    expect(el.querySelector('.pt-notice')?.textContent?.trim()).toBe('Conteúdo em português');
  });
});
