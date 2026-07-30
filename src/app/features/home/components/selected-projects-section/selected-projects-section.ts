import { Component } from '@angular/core';
import { FEATURED_PROJECTS } from '../../../../data/projects.data';
import { ProjectGrid } from '../../../projects/components/project-grid/project-grid';
import { SectionTitle } from '../../../../shared/components/section-title/section-title';

@Component({
  selector: 'app-selected-projects-section',
  imports: [ProjectGrid, SectionTitle],
  templateUrl: './selected-projects-section.html',
  styleUrl: './selected-projects-section.css',
})
export class SelectedProjectsSection {
  protected readonly projects = FEATURED_PROJECTS;
}
