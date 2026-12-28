import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  PROJECT_CATEGORY_LABELS,
  PortfolioProject,
} from '../../../../core/models/portfolio-project.model';

@Component({
  selector: 'app-project-card',
  imports: [RouterLink],
  templateUrl: './project-card.html',
  styleUrl: './project-card.css',
})
export class ProjectCard {
  readonly project = input.required<PortfolioProject>();
  protected readonly categoryLabel = computed(
    () => PROJECT_CATEGORY_LABELS[this.project().category],
  );
}
