import { Component } from '@angular/core';
import { PORTFOLIO_PROJECTS, SUPPORT_MISSIONS } from '../../data/projects.data';
import { TechnologyBadge } from '../../shared/components/technology-badge/technology-badge';
import { ProjectGrid } from './components/project-grid/project-grid';
import { GraphicWorkSection } from './components/graphic-work-section/graphic-work-section';

@Component({
  selector: 'app-projects-page',
  imports: [ProjectGrid, TechnologyBadge, GraphicWorkSection],
  templateUrl: './projects-page.html',
  styleUrl: './projects-page.css',
})
export class ProjectsPage {
  protected readonly projects = PORTFOLIO_PROJECTS;
  protected readonly supportMissions = SUPPORT_MISSIONS;

  protected hasPublicUrl(url: string): boolean {
    return /^https?:\/\/\S+$/i.test(url);
  }
}
