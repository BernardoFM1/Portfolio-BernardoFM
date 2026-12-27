import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Header } from './header';
import { TranslationService } from '../../services/translation.service';

describe('Header', () => {
  let fixture: ComponentFixture<Header>;
  let component: Header;
  let i18n: TranslationService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    i18n = TestBed.inject(TranslationService);
    i18n.setLang('pt');
    fixture.detectChanges();
  });

  it('should create the header', () => {
    expect(component).toBeTruthy();
  });

  it('should render brand and navigation in Portuguese by default', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.brand-text')?.textContent?.trim()).toBe('Bernardo Fernando');

    const navLinks = el.querySelectorAll<HTMLAnchorElement>('.desktop-nav .nav-link');
    expect(navLinks[0]?.textContent?.trim()).toBe('Projetos');
    expect(navLinks[1]?.textContent?.trim()).toBe('Experiência');
    expect(navLinks[2]?.textContent?.trim()).toBe('Artigos');
    expect(navLinks[2]?.getAttribute('href')).toBe('/artigos');
    expect(navLinks[3]?.textContent?.trim()).toBe('GitHub');
    expect(navLinks[4]?.textContent?.trim()).toBe('Contato');
    expect(navLinks[4]?.href).toContain('linkedin.com/in/bernardo-fernando1');
  });

  it('should update navigation when language changes to English', () => {
    i18n.setLang('en');
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const navLinks = el.querySelectorAll('.desktop-nav .nav-link');
    expect(navLinks[0]?.textContent?.trim()).toBe('Projects');
    expect(navLinks[1]?.textContent?.trim()).toBe('Experience');
    expect(navLinks[2]?.textContent?.trim()).toBe('Articles');
    expect(navLinks[3]?.textContent?.trim()).toBe('GitHub');
    expect(navLinks[4]?.textContent?.trim()).toBe('Contact');
  });

  it('should include mobile section links', () => {
    const el = fixture.nativeElement as HTMLElement;
    const mobileLinks = el.querySelectorAll('.mobile-nav .mobile-nav-link');
    expect(mobileLinks.length).toBe(3);
    expect(mobileLinks[0]?.textContent?.trim()).toBe('Projetos');
    expect(mobileLinks[1]?.textContent?.trim()).toBe('Experiência');
    expect(mobileLinks[2]?.textContent?.trim()).toBe('Artigos');
  });

  it('should include language toggle component', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-language-toggle')).toBeTruthy();
  });

  it('should include theme toggle component', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-theme-toggle')).toBeTruthy();
  });
});
