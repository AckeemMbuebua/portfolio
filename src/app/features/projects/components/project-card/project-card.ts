import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  PROJECT_CATEGORY_LABELS,
  PortfolioProject,
} from '../../../../core/models/portfolio-project.model';
import { TechnologyBadge } from '../../../../shared/components/technology-badge/technology-badge';

@Component({
  selector: 'app-project-card',
  imports: [RouterLink, TechnologyBadge],
  templateUrl: './project-card.html',
  styleUrl: './project-card.css',
})
export class ProjectCard {
  readonly project = input.required<PortfolioProject>();
  protected readonly categoryLabel = computed(
    () => PROJECT_CATEGORY_LABELS[this.project().category],
  );
  protected readonly visibleTechnologies = computed(() => this.project().technologies.slice(0, 3));
}
