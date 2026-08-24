import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  PROJECT_CATEGORY_LABELS,
  PortfolioProject,
} from '../../core/models/portfolio-project.model';
import { PORTFOLIO_PROJECTS } from '../../data/projects.data';
import { TechnologyBadge } from '../../shared/components/technology-badge/technology-badge';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-project-detail-page',
  imports: [RouterLink, TechnologyBadge],
  templateUrl: './project-detail-page.html',
  styleUrl: './project-detail-page.css',
})
export class ProjectDetailPage {
  readonly slug = input.required<string>();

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
  private readonly seo = inject(SeoService);

  private readonly seoTitles: Readonly<Record<string, string>> = {
    cinolu: 'cinolu.org — Projet front-end | Ackeem Mbuebua',
    'groupe-afrimmo': 'Groupe Afrimmo — Projet web | Ackeem Mbuebua',
    infoquiz: 'InfoQuiz — Application académique | Ackeem Mbuebua',
  };

  constructor() {
    effect(() => {
      const project = this.project();
      this.seo.setPageMetadata({
        title: project
          ? (this.seoTitles[project.slug] ?? `${project.title} | Ackeem Mbuebua`)
          : 'Projet introuvable — Ackeem Mbuebua',
        description: project
          ? project.shortDescription
          : 'Cette étude de cas n’est pas disponible dans le portfolio d’Ackeem Mbuebua.',
        path: `/projets/${this.slug()}`,
        type: 'article',
        imagePath: project?.coverImage.src,
        imageAlt: project?.coverImage.alt,
        imageWidth: project?.coverImage.width,
        imageHeight: project?.coverImage.height,
        robots: project ? 'index, follow' : 'noindex, follow',
      });
    });
  }

  protected formatIndex(index: number): string {
    return String(index + 1).padStart(2, '0');
  }
}
