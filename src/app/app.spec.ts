import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { TranslationService } from './services/translation.service';

describe('App', () => {
  let i18n: TranslationService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();

    i18n = TestBed.inject(TranslationService);
    router = TestBed.inject(Router);
    i18n.setLang('pt');
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render header with brand Bernardo Fernando and footer links', async () => {
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.brand-text')?.textContent?.trim()).toBe('Bernardo Fernando');

    const footerLinks = Array.from(compiled.querySelectorAll('.site-footer .footer-link')).map(
      (el) => el.textContent?.trim(),
    );
    expect(footerLinks).toEqual(['Projetos', 'Experiência', 'Artigos', 'GitHub', 'Contato']);
  });

  it('should render home sections without articles section on default route', async () => {
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-profile-hero')).toBeTruthy();
    expect(compiled.querySelector('app-project-carousel')).toBeTruthy();
    expect(compiled.querySelector('app-experience-section')).toBeTruthy();
    expect(compiled.querySelector('app-articles-page')).toBeNull();
  });

  it('should render dedicated articles page when navigating to /artigos', async () => {
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/artigos');
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-articles-page')).toBeTruthy();
    expect(compiled.querySelector('.page-title')?.textContent?.trim()).toBe('Artigos');
  });

  it('should react to language changes in home sections and footer', async () => {
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const titlesPt = Array.from(compiled.querySelectorAll('.section-title')).map((el) =>
      el.textContent?.trim(),
    );
    expect(titlesPt).toEqual(['PROJETOS', 'EXPERIÊNCIA']);

    i18n.setLang('en');
    fixture.detectChanges();

    const titlesEn = Array.from(compiled.querySelectorAll('.section-title')).map((el) =>
      el.textContent?.trim(),
    );
    expect(titlesEn).toEqual(['PROJECTS', 'EXPERIENCE']);

    const footerLinksEn = Array.from(compiled.querySelectorAll('.site-footer .footer-link')).map(
      (el) => el.textContent?.trim(),
    );
    expect(footerLinksEn).toEqual(['Projects', 'Experience', 'Articles', 'GitHub', 'Contact']);
  });
});
