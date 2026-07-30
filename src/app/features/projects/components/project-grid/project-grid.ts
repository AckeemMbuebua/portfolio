import { Component, input } from '@angular/core';
import { PortfolioProject } from '../../../../core/models/portfolio-project.model';
import { ProjectCard } from '../project-card/project-card';

@Component({
  selector: 'app-project-grid',
  imports: [ProjectCard],
  templateUrl: './project-grid.html',
  styleUrl: './project-grid.css',
})
export class ProjectGrid {
  readonly projects = input.required<readonly PortfolioProject[]>();
}
