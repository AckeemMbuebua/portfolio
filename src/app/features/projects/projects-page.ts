import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PORTFOLIO_PROJECTS, SUPPORT_MISSIONS } from '../../data/projects.data';
import { TechnologyBadge } from '../../shared/components/technology-badge/technology-badge';
import { ProjectGrid } from './components/project-grid/project-grid';
import { GraphicWorkSection } from './components/graphic-work-section/graphic-work-section';

@Component({
  selector: 'app-projects-page',
  imports: [RouterLink, RouterLinkActive, ProjectGrid, TechnologyBadge, GraphicWorkSection],
  templateUrl: './projects-page.html',
  styleUrl: './projects-page.css',
})
export class ProjectsPage {
  protected readonly projects = PORTFOLIO_PROJECTS;
  protected readonly supportMissions = SUPPORT_MISSIONS;
}
