import { DOCUMENT } from '@angular/common';
import { Component, effect, inject } from '@angular/core';
import { ExperienceSection } from '../../components/experience-section/experience-section';
import { ProfileHero } from '../../components/profile-hero/profile-hero';
import { ProjectCarousel } from '../../components/project-carousel/project-carousel';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [ProfileHero, ProjectCarousel, ExperienceSection],
  template: `
    <app-profile-hero></app-profile-hero>
    <app-project-carousel></app-project-carousel>
    <app-experience-section></app-experience-section>
  `,
})
export class HomePage {
  private readonly document = inject(DOCUMENT);
  private readonly i18n = inject(TranslationService);

  constructor() {
    effect(() => {
      if (this.document) {
        this.document.title =
          this.i18n.currentLang() === 'en'
            ? 'Bernardo Fernando — Portfolio'
            : 'Bernardo Fernando — Portfólio';
      }
    });
  }
}
