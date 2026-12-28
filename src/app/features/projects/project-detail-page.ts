import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  PROJECT_CATEGORY_LABELS,
  PortfolioProject,
} from '../../core/models/portfolio-project.model';
import { HAS_CONFIGURED_CONTACT } from '../../data/contact.data';
import { PORTFOLIO_PROJECTS } from '../../data/projects.data';
import { TechnologyBadge } from '../../shared/components/technology-badge/technology-badge';

@Component({
  selector: 'app-project-detail-page',
  imports: [RouterLink, TechnologyBadge],
  templateUrl: './project-detail-page.html',
  styleUrl: './project-detail-page.css',
})
export class ProjectDetailPage {
  readonly slug = input.required<string>();
  protected readonly hasContact = HAS_CONFIGURED_CONTACT;

  protected readonly projectIndex = computed(() =>
    PORTFOLIO_PROJECTS.findIndex((project) => project.slug === this.slug()),
  );
  protected readonly project = computed<PortfolioProject | undefined>(() => {
    const index = this.projectIndex();
    return index >= 0 ? PORTFOLIO_PROJECTS[index] : undefined;
  });
  protected readonly previousProject = computed<PortfolioProject | undefined>(() => {
    const index = this.projectIndex();
    return index > 0 ? PORTFOLIO_PROJECTS[index - 1] : undefined;
  });
  protected readonly nextProject = computed<PortfolioProject | undefined>(() => {
    const index = this.projectIndex();
    return index >= 0 && index < PORTFOLIO_PROJECTS.length - 1
      ? PORTFOLIO_PROJECTS[index + 1]
      : undefined;
  });
  protected readonly categoryLabel = computed(() => {
    const project = this.project();
    return project ? PROJECT_CATEGORY_LABELS[project.category] : '';
  });
}
