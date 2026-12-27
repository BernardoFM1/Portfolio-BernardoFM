import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExperienceSection } from './experience-section';
import { TranslationService } from '../../services/translation.service';

describe('ExperienceSection', () => {
  let fixture: ComponentFixture<ExperienceSection>;
  let i18n: TranslationService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExperienceSection],
    }).compileComponents();

    fixture = TestBed.createComponent(ExperienceSection);
    i18n = TestBed.inject(TranslationService);
    i18n.setLang('pt');
    fixture.detectChanges();
  });

  it('should render work experience and education entries in Portuguese', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.section-title')?.textContent?.trim()).toBe('EXPERIÊNCIA');

    const subsections = Array.from(el.querySelectorAll('.subsection-title')).map((n) =>
      n.textContent?.trim(),
    );
    expect(subsections).toEqual(['Experiência Profissional', 'Formação Acadêmica']);

    const roles = Array.from(el.querySelectorAll('.entry-role')).map((n) => n.textContent?.trim());
    expect(roles).toEqual([
      'Eletricista de Manutenção',
      'Estagiário de Automação Industrial',
      'Licenciatura em Computação (4º período)',
      'Técnico em Automação Industrial',
    ]);
  });

  it('should translate experience and education content to English', () => {
    i18n.setLang('en');
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.section-title')?.textContent?.trim()).toBe('EXPERIENCE');

    const subsections = Array.from(el.querySelectorAll('.subsection-title')).map((n) =>
      n.textContent?.trim(),
    );
    expect(subsections).toEqual(['Work Experience', 'Education']);

    const roles = Array.from(el.querySelectorAll('.entry-role')).map((n) => n.textContent?.trim());
    expect(roles[0]).toBe('Maintenance Electrician');
    expect(roles[2]).toContain('B.Sc. in Computing');
  });
});
