import { Component, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { TranslationService } from './services/translation.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly i18n = inject(TranslationService);

  readonly githubUrl = input<string>('https://github.com/BernardoFM1');
  readonly contactUrl = input<string>('https://www.linkedin.com/in/bernardo-fernando1/');
}
