import { Component, computed, inject, input, output } from '@angular/core';
import { ProjectItem } from '../../models/project.model';
import { TranslationService } from '../../services/translation.service';
import { formatIsoDate } from '../../utils/date-formatter';
import { getProjectTechnologies } from '../../utils/tech-formatter';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [],
  templateUrl: './project-card.html',
  styleUrl: './project-card.css',
})
export class ProjectCard {
  protected readonly i18n = inject(TranslationService);

  readonly project = input.required<ProjectItem>();
  readonly variant = input<'featured' | 'neighbor'>('featured');
  readonly position = input<'prev' | 'active' | 'next'>('active');

  readonly selectCard = output<void>();

  readonly technologies = computed(() => getProjectTechnologies(this.project()));
  readonly formattedUpdatedAt = computed(() =>
    formatIsoDate(this.project().pushedAt, this.i18n.currentLang(), 'month-year'),
  );

  onNeighborClick(): void {
    if (this.variant() === 'neighbor') {
      this.selectCard.emit();
    }
  }

  onKeydown(event: KeyboardEvent): void {
    if (this.variant() === 'neighbor' && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      this.selectCard.emit();
    }
  }
}
