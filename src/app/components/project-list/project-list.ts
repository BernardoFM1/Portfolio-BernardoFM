import { Component, inject, input } from '@angular/core';
import { ProjectItem } from '../../models/project.model';
import { TranslationService } from '../../services/translation.service';
import { formatIsoDate } from '../../utils/date-formatter';
import { formatTechnology } from '../../utils/tech-formatter';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [],
  templateUrl: './project-list.html',
  styleUrl: './project-list.css',
})
export class ProjectList {
  protected readonly i18n = inject(TranslationService);

  readonly projects = input.required<ProjectItem[]>();

  formatUpdated(isoDate: string): string {
    return formatIsoDate(isoDate, this.i18n.currentLang(), 'month-year');
  }

  formatTopic(topic: string): string {
    return formatTechnology(topic);
  }
}
